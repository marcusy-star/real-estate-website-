// ===== Navigation =====
document.addEventListener('DOMContentLoaded', function() {
  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
  }

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 50);
  });

  // CTA button opens modal
  const navCtaBtn = document.getElementById('navCtaBtn');
  if (navCtaBtn) {
    navCtaBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  }

  // Close modal on overlay click
  const modalOverlay = document.getElementById('leadModal');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // Initialize page content
  initPage();

  // Show exit-intent popup after 30s for non-returning visitors
  setTimeout(() => {
    if (!sessionStorage.getItem('modalShown')) {
      document.addEventListener('mouseleave', exitIntentHandler);
    }
  }, 30000);
});

function initPage() {
  const path = window.location.pathname;

  if (path === '/' || path === '/index.html') {
    renderFeaturedListings();
  } else if (path === '/listings.html') {
    renderAllListings();
  } else if (path === '/property.html') {
    renderPropertyDetail();
  }
}

// ===== Featured Listings (Home Page) =====
function renderFeaturedListings() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  const featured = PROPERTIES.filter(p => p.featured).slice(0, 6);
  grid.innerHTML = featured.map(createPropertyCard).join('');
}

// ===== All Listings Page =====
function renderAllListings(filtered) {
  const grid = document.getElementById('listingsGrid');
  const count = document.getElementById('resultsCount');
  if (!grid) return;

  const properties = filtered || PROPERTIES.filter(p => p.status === 'active');
  grid.innerHTML = properties.map(createPropertyCard).join('');
  if (count) {
    count.textContent = `Showing ${properties.length} ${properties.length === 1 ? 'property' : 'properties'}`;
  }
}

// ===== Search & Filter =====
function searchProperties() {
  const location = document.getElementById('searchLocation').value.toLowerCase();
  const type = document.getElementById('searchType').value;
  const priceRange = document.getElementById('searchPrice').value;

  // Build query params and redirect to listings
  const params = new URLSearchParams();
  if (location) params.set('location', location);
  if (type) params.set('type', type);
  if (priceRange) params.set('price', priceRange);

  window.location.href = '/listings.html?' + params.toString();
}

function applyFilters() {
  let results = PROPERTIES.filter(p => p.status === 'active');

  const location = document.getElementById('filterLocation').value.toLowerCase();
  const type = document.getElementById('filterType').value;
  const priceRange = document.getElementById('filterPrice').value;
  const beds = document.getElementById('filterBeds').value;
  const sort = document.getElementById('filterSort').value;

  if (location) {
    results = results.filter(p =>
      p.address.toLowerCase().includes(location) ||
      p.city.toLowerCase().includes(location) ||
      p.zip.includes(location)
    );
  }

  if (type) {
    results = results.filter(p => p.type === type);
  }

  if (priceRange) {
    const [min, max] = priceRange.split('-').map(Number);
    results = results.filter(p => p.price >= min && p.price <= max);
  }

  if (beds) {
    results = results.filter(p => p.beds >= parseInt(beds));
  }

  // Sort
  switch (sort) {
    case 'price-low':
      results.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      results.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      results.sort((a, b) => (b.yearBuilt || 0) - (a.yearBuilt || 0));
      break;
    default:
      results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }

  renderAllListings(results);
}

// Apply URL params on listings page load
if (window.location.pathname === '/listings.html') {
  window.addEventListener('DOMContentLoaded', () => {
    // handled by initPage, but also parse query params
  });

  document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('location')) document.getElementById('filterLocation').value = params.get('location');
    if (params.get('type')) document.getElementById('filterType').value = params.get('type');
    if (params.get('price')) document.getElementById('filterPrice').value = params.get('price');
    if (params.has('location') || params.has('type') || params.has('price')) {
      applyFilters();
    }
  });
}

// ===== Property Detail =====
function viewProperty(id) {
  window.location.href = '/property.html?id=' + id;
}

function renderPropertyDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const property = PROPERTIES.find(p => p.id === id);
  const container = document.getElementById('propertyDetail');

  if (!property || !container) {
    if (container) container.innerHTML = '<p>Property not found. <a href="/listings.html">Browse all listings</a>.</p>';
    return;
  }

  // Set page title
  document.title = `${property.title} — Prestige Realty`;

  // Set hidden form fields
  const propIdField = document.getElementById('inquiryPropertyId');
  const propTitleField = document.getElementById('inquiryPropertyTitle');
  if (propIdField) propIdField.value = property.id;
  if (propTitleField) propTitleField.value = property.title;

  container.innerHTML = `
    <div class="detail-gallery">${property.icon}</div>
    <div class="detail-info">
      <h1>${property.title}</h1>
      <p class="detail-address">${property.address}</p>
      <div class="detail-price">${formatPrice(property.price)}</div>
      <div class="detail-features">
        ${property.beds ? `<div class="detail-feature"><strong>${property.beds}</strong>&nbsp;Bedrooms</div>` : ''}
        ${property.baths ? `<div class="detail-feature"><strong>${property.baths}</strong>&nbsp;Bathrooms</div>` : ''}
        ${property.sqft ? `<div class="detail-feature"><strong>${property.sqft.toLocaleString()}</strong>&nbsp;Sq Ft</div>` : ''}
        <div class="detail-feature"><strong>${property.type.charAt(0).toUpperCase() + property.type.slice(1)}</strong></div>
        ${property.yearBuilt ? `<div class="detail-feature"><strong>${property.yearBuilt}</strong>&nbsp;Year Built</div>` : ''}
        <div class="detail-feature"><strong>${property.lot}</strong>&nbsp;Lot</div>
        ${property.garage ? `<div class="detail-feature"><strong>${property.garage}</strong>&nbsp;Garage</div>` : ''}
      </div>
      <div class="detail-description">
        <h3>About This Property</h3>
        <p>${property.description}</p>
      </div>
      <div class="detail-description">
        <h3>Property Highlights</h3>
        <ul class="detail-highlights">
          ${property.highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

// ===== Modal =====
function openModal() {
  document.getElementById('leadModal').classList.add('active');
  document.body.style.overflow = 'hidden';
  sessionStorage.setItem('modalShown', 'true');
}

function closeModal() {
  document.getElementById('leadModal').classList.remove('active');
  document.body.style.overflow = '';
}

// Exit-intent handler
function exitIntentHandler(e) {
  if (e.clientY < 10) {
    openModal();
    document.removeEventListener('mouseleave', exitIntentHandler);
  }
}

// ===== Toast Notification =====
function showToast(message, type) {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${type || 'success'}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// ===== Form Submissions (Lead Capture) =====
async function submitLead(formData, formType) {
  try {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData, formType, timestamp: new Date().toISOString() })
    });
    const data = await response.json();
    if (data.success) {
      return true;
    }
    throw new Error(data.error || 'Submission failed');
  } catch (err) {
    console.error('Lead submission error:', err);
    // Still show success to user if server is unreachable (store locally)
    const pending = JSON.parse(localStorage.getItem('pendingLeads') || '[]');
    pending.push({ ...formData, formType, timestamp: new Date().toISOString() });
    localStorage.setItem('pendingLeads', JSON.stringify(pending));
    return true;
  }
}

function getFormData(form) {
  const data = {};
  new FormData(form).forEach((value, key) => {
    data[key] = value;
  });
  return data;
}

// Consultation form (modal)
async function submitConsultation(e) {
  e.preventDefault();
  const form = e.target;
  const data = getFormData(form);
  await submitLead(data, 'consultation');
  form.innerHTML = '<div class="success-message">Thank you! One of our agents will contact you within 24 hours.</div>';
  showToast('Consultation request received!', 'success');
  setTimeout(closeModal, 3000);
}

// Home valuation form
async function submitValuation(e) {
  e.preventDefault();
  const form = e.target;
  const data = getFormData(form);
  await submitLead(data, 'valuation');
  form.innerHTML = '<div class="success-message">Thank you! Your free home valuation report will be sent to your email within 24 hours.</div>';
  showToast('Valuation request submitted!', 'success');
}

// Newsletter signup
async function submitNewsletter(e) {
  e.preventDefault();
  const form = e.target;
  const data = getFormData(form);
  await submitLead(data, 'newsletter');
  form.innerHTML = '<div class="success-message">You\'re subscribed! Check your inbox for a welcome email.</div>';
  showToast('Successfully subscribed!', 'success');
}

// Property inquiry form
async function submitInquiry(e) {
  e.preventDefault();
  const form = e.target;
  const data = getFormData(form);
  await submitLead(data, 'property_inquiry');
  form.innerHTML = '<div class="success-message">Thank you for your interest! An agent will contact you shortly to schedule a showing.</div>';
  showToast('Inquiry sent successfully!', 'success');
}

// Buyer requirements form
async function submitBuyerLead(e) {
  e.preventDefault();
  const form = e.target;
  const data = getFormData(form);
  await submitLead(data, 'buyer_requirements');
  form.innerHTML = '<div class="success-message">Got it! We\'ll search for matching properties and get back to you within 48 hours.</div>';
  showToast('Requirements submitted!', 'success');
}

// Contact form
async function submitContact(e) {
  e.preventDefault();
  const form = e.target;
  const data = getFormData(form);
  await submitLead(data, 'contact');
  form.innerHTML = '<div class="success-message">Message sent successfully! We\'ll respond within 24 hours.</div>';
  showToast('Message sent!', 'success');
}
