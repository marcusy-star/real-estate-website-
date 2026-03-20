// Sample property data - in production this would come from a database/API
const PROPERTIES = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    address: "1234 Oakwood Drive, Maplewood, ST 12345",
    city: "Maplewood",
    zip: "12345",
    price: 895000,
    type: "house",
    beds: 5,
    baths: 4,
    sqft: 3800,
    yearBuilt: 2021,
    lot: "0.35 acres",
    garage: 3,
    featured: true,
    status: "active",
    icon: "&#127968;",
    description: "Stunning modern villa featuring an open-concept layout with soaring ceilings, chef's kitchen with premium appliances, and resort-style backyard with heated pool. Smart home technology throughout. Located in a top-rated school district.",
    highlights: ["Heated Pool & Spa", "Smart Home System", "Chef's Kitchen", "Wine Cellar", "Home Theater", "Solar Panels", "EV Charging", "Walk-in Closets"]
  },
  {
    id: 2,
    title: "Downtown Penthouse Condo",
    address: "500 City Center Blvd, Unit PH3, Downtown, ST 12346",
    city: "Downtown",
    zip: "12346",
    price: 1250000,
    type: "condo",
    beds: 3,
    baths: 3,
    sqft: 2400,
    yearBuilt: 2023,
    lot: "N/A",
    garage: 2,
    featured: true,
    status: "active",
    icon: "&#127961;",
    description: "Breathtaking penthouse with panoramic city views from floor-to-ceiling windows. Italian marble finishes, private terrace, and exclusive concierge service. Steps from fine dining, entertainment, and transit.",
    highlights: ["Panoramic Views", "Private Terrace", "Concierge Service", "Marble Finishes", "Rooftop Access", "Fitness Center", "Doorman", "Valet Parking"]
  },
  {
    id: 3,
    title: "Charming Colonial Family Home",
    address: "78 Elm Street, Riverside, ST 12347",
    city: "Riverside",
    zip: "12347",
    price: 485000,
    type: "house",
    beds: 4,
    baths: 2.5,
    sqft: 2600,
    yearBuilt: 1998,
    lot: "0.5 acres",
    garage: 2,
    featured: true,
    status: "active",
    icon: "&#127969;",
    description: "Beautiful colonial home on a quiet tree-lined street. Newly renovated kitchen and bathrooms, hardwood floors throughout, and a spacious fenced backyard perfect for families. Excellent school district.",
    highlights: ["Renovated Kitchen", "Hardwood Floors", "Fenced Yard", "Fireplace", "Deck & Patio", "New Roof 2024", "Central AC", "Storage Shed"]
  },
  {
    id: 4,
    title: "Waterfront Townhouse",
    address: "22 Harbor Walk, Lakeview, ST 12348",
    city: "Lakeview",
    zip: "12348",
    price: 625000,
    type: "townhouse",
    beds: 3,
    baths: 2.5,
    sqft: 2100,
    yearBuilt: 2019,
    lot: "0.12 acres",
    garage: 2,
    featured: true,
    status: "active",
    icon: "&#127965;",
    description: "Luxury waterfront townhouse with stunning lake views from every level. Open floor plan, gourmet kitchen, and private dock access. Community pool and walking trails. Low-maintenance living at its finest.",
    highlights: ["Lake Views", "Private Dock", "Community Pool", "Walking Trails", "Gourmet Kitchen", "Rooftop Deck", "Gas Fireplace", "Custom Closets"]
  },
  {
    id: 5,
    title: "Cozy Starter Home",
    address: "445 Pine Lane, Greenfield, ST 12349",
    city: "Greenfield",
    zip: "12349",
    price: 275000,
    type: "house",
    beds: 3,
    baths: 2,
    sqft: 1450,
    yearBuilt: 2005,
    lot: "0.25 acres",
    garage: 1,
    featured: false,
    status: "active",
    icon: "&#127968;",
    description: "Perfect starter home in a friendly neighborhood. Well-maintained with updated appliances, bright living spaces, and a lovely backyard garden. Close to parks, shopping, and public transit.",
    highlights: ["Updated Appliances", "Backyard Garden", "Near Parks", "Public Transit", "New Paint", "Central Heat", "Basement", "Quiet Street"]
  },
  {
    id: 6,
    title: "Executive Estate",
    address: "1 Prestige Court, Hilltop, ST 12350",
    city: "Hilltop",
    zip: "12350",
    price: 2100000,
    type: "house",
    beds: 6,
    baths: 5.5,
    sqft: 6200,
    yearBuilt: 2020,
    lot: "1.2 acres",
    garage: 4,
    featured: true,
    status: "active",
    icon: "&#127984;",
    description: "Magnificent estate on over an acre of manicured grounds. Features a grand foyer, library, home office, guest suite, and resort-style outdoor living with infinity pool. Truly one of a kind.",
    highlights: ["Infinity Pool", "Home Library", "Guest Suite", "Wine Room", "Outdoor Kitchen", "Tennis Court", "Home Office", "Security System"]
  },
  {
    id: 7,
    title: "Urban Loft Condo",
    address: "200 Arts District Way, Unit 4B, Downtown, ST 12346",
    city: "Downtown",
    zip: "12346",
    price: 380000,
    type: "condo",
    beds: 1,
    baths: 1,
    sqft: 950,
    yearBuilt: 2018,
    lot: "N/A",
    garage: 1,
    featured: false,
    status: "active",
    icon: "&#127961;",
    description: "Trendy loft-style condo in the heart of the Arts District. Exposed brick, 14-foot ceilings, industrial chic finishes, and a private balcony. Walk to galleries, restaurants, and nightlife.",
    highlights: ["Exposed Brick", "14ft Ceilings", "Private Balcony", "In-Unit Laundry", "Bike Storage", "Pet Friendly", "Rooftop Lounge", "Near Transit"]
  },
  {
    id: 8,
    title: "Spacious Ranch Home",
    address: "890 Meadow Road, Oakdale, ST 12351",
    city: "Oakdale",
    zip: "12351",
    price: 420000,
    type: "house",
    beds: 4,
    baths: 3,
    sqft: 2800,
    yearBuilt: 2010,
    lot: "0.6 acres",
    garage: 2,
    featured: false,
    status: "active",
    icon: "&#127968;",
    description: "Single-story ranch home on a generous lot. Open layout with vaulted ceilings, spacious master suite, finished basement with rec room, and large yard with mature trees. Great for multi-generational living.",
    highlights: ["Single Story", "Vaulted Ceilings", "Finished Basement", "Rec Room", "Mature Trees", "Sprinkler System", "New HVAC", "Workshop"]
  },
  {
    id: 9,
    title: "Luxury Townhome Community",
    address: "55 Village Square, Brookside, ST 12352",
    city: "Brookside",
    zip: "12352",
    price: 525000,
    type: "townhouse",
    beds: 3,
    baths: 2.5,
    sqft: 2000,
    yearBuilt: 2022,
    lot: "0.08 acres",
    garage: 2,
    featured: false,
    status: "active",
    icon: "&#127970;",
    description: "Brand-new luxury townhome in a vibrant community. Designer finishes, quartz countertops, hardwood floors, and a private rooftop terrace with mountain views. Community amenities include pool, gym, and dog park.",
    highlights: ["Rooftop Terrace", "Quartz Counters", "Hardwood Floors", "Community Pool", "Gym Access", "Dog Park", "Mountain Views", "New Construction"]
  },
  {
    id: 10,
    title: "Development Land Parcel",
    address: "Lot 12, Sunrise Estates, Westfield, ST 12353",
    city: "Westfield",
    zip: "12353",
    price: 185000,
    type: "land",
    beds: 0,
    baths: 0,
    sqft: 0,
    yearBuilt: null,
    lot: "2.5 acres",
    garage: 0,
    featured: false,
    status: "active",
    icon: "&#127795;",
    description: "Prime 2.5-acre lot in the exclusive Sunrise Estates development. Utilities available at the street. Gentle slope with mature oaks and beautiful sunset views. Architectural review ensures quality homes in the neighborhood.",
    highlights: ["2.5 Acres", "Utilities Available", "Mature Trees", "Sunset Views", "Paved Roads", "Low HOA", "Custom Build OK", "Near Schools"]
  },
  {
    id: 11,
    title: "Renovated Victorian",
    address: "312 Heritage Avenue, Old Town, ST 12354",
    city: "Old Town",
    zip: "12354",
    price: 575000,
    type: "house",
    beds: 4,
    baths: 3,
    sqft: 3200,
    yearBuilt: 1920,
    lot: "0.3 acres",
    garage: 1,
    featured: true,
    status: "active",
    icon: "&#127976;",
    description: "Meticulously restored Victorian gem blending original character with modern luxury. Original hardwood and stained glass paired with a modern kitchen, spa-like bathrooms, and energy-efficient systems throughout.",
    highlights: ["Original Hardwood", "Stained Glass", "Modern Kitchen", "Spa Bathrooms", "Wrap-around Porch", "Turret Room", "Garden", "Historic District"]
  },
  {
    id: 12,
    title: "Contemporary Smart Home",
    address: "99 Innovation Drive, Techville, ST 12355",
    city: "Techville",
    zip: "12355",
    price: 750000,
    type: "house",
    beds: 4,
    baths: 3.5,
    sqft: 3000,
    yearBuilt: 2024,
    lot: "0.28 acres",
    garage: 2,
    featured: false,
    status: "active",
    icon: "&#127960;",
    description: "Cutting-edge smart home with fully integrated automation, solar array, and EV charging. Sleek modern design with open spaces, floor-to-ceiling glass, and sustainable materials throughout. Net-zero energy capable.",
    highlights: ["Full Automation", "Solar Array", "EV Charging", "Net-Zero Ready", "Floor-to-Ceiling Glass", "Sustainable Materials", "Home Office", "Green Roof"]
  }
];

// Helper to format price
function formatPrice(price) {
  return '$' + price.toLocaleString();
}

// Generate property card HTML
function createPropertyCard(property) {
  return `
    <div class="property-card" onclick="viewProperty(${property.id})">
      <div class="property-image">
        <div class="property-image-placeholder">
          <span>${property.icon}</span>
          <span class="price-tag">${property.type.toUpperCase()}</span>
        </div>
        ${property.featured ? '<span class="property-badge">Featured</span>' : ''}
        ${property.status === 'sold' ? '<span class="property-badge sold">Sold</span>' : ''}
      </div>
      <div class="property-info">
        <div class="property-price">${formatPrice(property.price)}</div>
        <div class="property-address">${property.address}</div>
        <div class="property-features">
          ${property.beds ? `<span class="property-feature"><strong>${property.beds}</strong> Beds</span>` : ''}
          ${property.baths ? `<span class="property-feature"><strong>${property.baths}</strong> Baths</span>` : ''}
          ${property.sqft ? `<span class="property-feature"><strong>${property.sqft.toLocaleString()}</strong> sqft</span>` : ''}
          ${property.lot !== 'N/A' ? `<span class="property-feature"><strong>${property.lot}</strong></span>` : ''}
        </div>
      </div>
    </div>
  `;
}
