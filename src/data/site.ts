// Facts about Becker's in one place. Anything marked CONFIRM came from press,
// reviews or the old site and should be checked with the owners.
export const site = {
  name: 'Becker’s Restaurant',
  url: 'https://beckersashtabula.com',
  phone: '(440) 993-1131',
  tel: 'tel:+14409931131',
  email: 'Beckersrestaurant7228@yahoo.com',
  street: '1601 West Prospect Road',
  city: 'Ashtabula',
  region: 'OH',
  zip: '44004',
  // From the restaurant's own Google listing.
  geo: { lat: 41.8601876, lng: -80.8047615 },
  directions: 'https://www.google.com/maps/dir/?api=1&destination=Becker%27s+Restaurant%2C+1601+W+Prospect+Rd%2C+Ashtabula%2C+OH+44004',
  mapEmbed: 'https://www.google.com/maps?cid=13034533971716987153&output=embed',
  menuPdf: '/menu/beckers-menu.pdf',
}

// Each profile was opened or matched to the 1601 W Prospect Rd address before it went in.
export const profiles = [
  { id: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/BeckersRestaurantAshtabula' },
  { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/beckersashtabula/' },
  { id: 'google', name: 'Google', url: 'https://www.google.com/maps?cid=13034533971716987153' },
  { id: 'yelp', name: 'Yelp', url: 'https://www.yelp.com/biz/becker-s-restaurant-ashtabula' },
  { id: 'tripadvisor', name: 'Tripadvisor', url: 'https://www.tripadvisor.com/Restaurant_Review-g29940-d19743050-Reviews-Beckers_Restaurant-Ashtabula_Ohio.html' },
] as const

export const nav = [
  { href: '/menu/', label: 'Menu' },
  { href: '/bakery/', label: 'Bakery' },
  { href: '/catering/', label: 'Catering' },
  { href: '/private-room/', label: 'Private room' },
  { href: '/contact/', label: 'Visit' },
]

// Word for word from five-star Google reviews posted in 2026.
export const reviews = {
  pancakes: { name: 'Barbara Ruhlman', text: 'Great potato pancakes!' },
  lake: {
    name: 'Mark Kopsack',
    text: 'Had 10 of us invade for lunch after being on Lake Erie last Sunday. They were fairly busy to begin with but took our group in stride.',
  },
  room: {
    name: 'DM Walk',
    text: 'We had a large party and rented the back room. Service was EXCELLENT. Food was good and price is good. The room made for a great time.',
  },
  home: { name: 'Gail Cusano', text: 'Wonderful food and the taste is more like good home cooking!' },
  wings: { name: 'Rayann Pal', text: 'Our go to in ashtabula for wing night! every thursday night. great wings and great prices.' },
  baked: { name: 'Jack Provencio', text: 'Good food. Excellent baked goods.' },
  breakfast: { name: 'Danielle Gilliard Pella', text: 'Pancakes, eggs, sausage, waffles, and bacon-- all excellent!' },
  favorite: {
    name: 'Michael Arnett',
    text: 'We originally started going there because we heard that they still made the original style Perkin’s potatoe pancakes but we have discovered that almost everything on the menu is excellent!',
  },
}

// CONFIRM: from 2026 Google reviews and the county tourism listing.
export const week = [
  { dow: 1, day: 'Monday', short: 'Mon', open: '7', close: '9', special: 'Soup and salad bar' },
  { dow: 2, day: 'Tuesday', short: 'Tue', open: '7', close: '9', special: 'Soup and salad bar' },
  { dow: 3, day: 'Wednesday', short: 'Wed', open: '7', close: '9', special: 'Soup and salad bar' },
  { dow: 4, day: 'Thursday', short: 'Thu', open: '7', close: '9', special: 'Wing night' },
  { dow: 5, day: 'Friday', short: 'Fri', open: '7', close: '9', special: 'All you can eat fish' },
  { dow: 6, day: 'Saturday', short: 'Sat', open: '7', close: '9', special: 'Breakfast buffet' },
  { dow: 0, day: 'Sunday', short: 'Sun', open: '7', close: '4', special: 'Breakfast buffet' },
]

// The flavors on the printed menu and on the cards in the bakery case.
export const muffins = [
  { id: 'blueberry', name: 'Blueberry' },
  { id: 'double-chocolate', name: 'Double Chocolate' },
  { id: 'apple-cinnamon', name: 'Apple Cinnamon' },
  { id: 'banana-nut', name: 'Banana Nut' },
  { id: 'boston-cream', name: 'Boston Cream' },
  { id: 'black-forest', name: 'Black Forest' },
  { id: 'cranberry-orange-nut', name: 'Cranberry Orange Nut' },
  { id: 'chocolate-peanut-butter', name: 'Chocolate Peanut Butter' },
  { id: 'morning-glory', name: 'Morning Glory' },
]

export const eventTypes = [
  'Family Gathering',
  'Work Event',
  'Shower or Celebration',
  'Funeral or Memorial Meal',
  'Private Room Booking',
  'Other',
]
export const roles = [
  { value: 'Server', name: 'Servers', text: 'Days, evenings and weekends.' },
  { value: 'Line Cook', name: 'Line cooks', text: 'Breakfast, lunch and dinner stations.' },
  { value: 'Dishwasher / Prep', name: 'Dishwashers and prep', text: 'The kitchen falls apart without you.' },
  { value: 'Host', name: 'Hosts', text: 'The first smile through the door.' },
]
