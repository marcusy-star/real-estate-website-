const express = require('express');
const path = require('path');
const Database = require('better-sqlite3');

const app = express();
const PORT = process.env.PORT || 3000;

// ===== Database Setup =====
const db = new Database(path.join(__dirname, 'data', 'leads.db'));

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');

// Create leads table
db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    form_type TEXT NOT NULL,
    name TEXT,
    first_name TEXT,
    last_name TEXT,
    email TEXT,
    phone TEXT,
    address TEXT,
    interest TEXT,
    subject TEXT,
    budget TEXT,
    message TEXT,
    requirements TEXT,
    timeframe TEXT,
    preapproved INTEGER DEFAULT 0,
    property_id TEXT,
    property_title TEXT,
    consent INTEGER DEFAULT 0,
    source_page TEXT,
    ip_address TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Create index on email for quick lookups
db.exec(`CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email)`);
db.exec(`CREATE INDEX IF NOT EXISTS idx_leads_form_type ON leads(form_type)`);
db.exec(`CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at)`);

// ===== Middleware =====
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ===== API Routes =====

// Submit a new lead
app.post('/api/leads', (req, res) => {
  try {
    const data = req.body;
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

    // Basic validation
    const email = data.email;
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, error: 'Invalid email address' });
    }

    const stmt = db.prepare(`
      INSERT INTO leads (
        form_type, name, first_name, last_name, email, phone,
        address, interest, subject, budget, message, requirements,
        timeframe, preapproved, property_id, property_title,
        consent, source_page, ip_address
      ) VALUES (
        @form_type, @name, @first_name, @last_name, @email, @phone,
        @address, @interest, @subject, @budget, @message, @requirements,
        @timeframe, @preapproved, @property_id, @property_title,
        @consent, @source_page, @ip_address
      )
    `);

    const result = stmt.run({
      form_type: data.formType || 'unknown',
      name: data.name || null,
      first_name: data.firstName || null,
      last_name: data.lastName || null,
      email: data.email || null,
      phone: data.phone || null,
      address: data.address || null,
      interest: data.interest || null,
      subject: data.subject || null,
      budget: data.budget || null,
      message: data.message || null,
      requirements: data.requirements || null,
      timeframe: data.timeframe || null,
      preapproved: data.preapproved ? 1 : 0,
      property_id: data.property_id || null,
      property_title: data.property_title || null,
      consent: data.consent ? 1 : 0,
      source_page: data.sourcePage || req.headers.referer || null,
      ip_address: ip
    });

    console.log(`[LEAD] New ${data.formType} lead captured - ID: ${result.lastInsertRowid} | Email: ${data.email || 'N/A'}`);

    res.json({ success: true, id: result.lastInsertRowid });
  } catch (error) {
    console.error('[ERROR] Lead submission failed:', error.message);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// Get all leads (simple admin endpoint)
app.get('/api/leads', (req, res) => {
  try {
    const { type, limit = 50, offset = 0 } = req.query;
    let query = 'SELECT * FROM leads';
    const params = {};

    if (type) {
      query += ' WHERE form_type = @type';
      params.type = type;
    }

    query += ' ORDER BY created_at DESC LIMIT @limit OFFSET @offset';
    params.limit = parseInt(limit);
    params.offset = parseInt(offset);

    const leads = db.prepare(query).all(params);
    const countQuery = type
      ? db.prepare('SELECT COUNT(*) as total FROM leads WHERE form_type = @type').get({ type })
      : db.prepare('SELECT COUNT(*) as total FROM leads').get();

    res.json({
      success: true,
      total: countQuery.total,
      leads
    });
  } catch (error) {
    console.error('[ERROR] Fetching leads failed:', error.message);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// Get lead stats
app.get('/api/leads/stats', (req, res) => {
  try {
    const total = db.prepare('SELECT COUNT(*) as count FROM leads').get();
    const byType = db.prepare(
      'SELECT form_type, COUNT(*) as count FROM leads GROUP BY form_type ORDER BY count DESC'
    ).all();
    const today = db.prepare(
      "SELECT COUNT(*) as count FROM leads WHERE date(created_at) = date('now')"
    ).get();
    const thisWeek = db.prepare(
      "SELECT COUNT(*) as count FROM leads WHERE created_at >= datetime('now', '-7 days')"
    ).get();

    res.json({
      success: true,
      stats: {
        total: total.count,
        today: today.count,
        thisWeek: thisWeek.count,
        byType
      }
    });
  } catch (error) {
    console.error('[ERROR] Stats fetch failed:', error.message);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// Export leads as CSV
app.get('/api/leads/export', (req, res) => {
  try {
    const leads = db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all();

    if (leads.length === 0) {
      return res.status(404).json({ success: false, error: 'No leads to export' });
    }

    const headers = Object.keys(leads[0]);
    const csvRows = [
      headers.join(','),
      ...leads.map(lead =>
        headers.map(h => {
          const val = lead[h];
          if (val === null || val === undefined) return '';
          const str = String(val).replace(/"/g, '""');
          return `"${str}"`;
        }).join(',')
      )
    ];

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=leads-export.csv');
    res.send(csvRows.join('\n'));
  } catch (error) {
    console.error('[ERROR] Export failed:', error.message);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// ===== Catch-all: serve index.html for SPA-like routing =====
app.get('*', (req, res) => {
  const filePath = path.join(__dirname, 'public', req.path);
  res.sendFile(filePath, (err) => {
    if (err) {
      res.sendFile(path.join(__dirname, 'public', 'index.html'));
    }
  });
});

// ===== Start Server =====
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════════╗
  ║   Prestige Realty Website Server         ║
  ║   Running on http://localhost:${PORT}       ║
  ║                                          ║
  ║   Pages:                                 ║
  ║   • Home:     http://localhost:${PORT}/      ║
  ║   • Listings: http://localhost:${PORT}/listings.html  ║
  ║   • About:    http://localhost:${PORT}/about.html     ║
  ║   • Contact:  http://localhost:${PORT}/contact.html   ║
  ║                                          ║
  ║   API Endpoints:                         ║
  ║   • POST /api/leads        (submit)      ║
  ║   • GET  /api/leads        (view all)    ║
  ║   • GET  /api/leads/stats  (dashboard)   ║
  ║   • GET  /api/leads/export (CSV export)  ║
  ╚══════════════════════════════════════════╝
  `);
});
