/* =========================================================
   INAIA — content
   Edit names, text and menu items here. No code changes needed.
   ========================================================= */

/* ---------- Nav: Products mega menu ---------- */
const PRODUCT_MENU = {
  'Dinnerware':         ['Plates', 'Bowls', 'Cup', 'Cloche', 'Saucers', 'Platters', 'Creamer', 'Holloware'],
  'Drinkware':          ['Mugs', 'Cups', 'Tumblers', 'Jugs', 'Pitchers'],
  'Serveware':          ['Platters', 'Serving Bowls', 'Trays', 'Cake Stands', 'Gravy Boats', 'Cloche'],
  'Tea & Coffee':       ['Teapots', 'Coffee Pots', 'Tea Cups', 'Espresso Cups', 'Saucers', 'Sugar Bowls', 'Creamers'],
  'Hollowware':         ['Vases', 'Candle Holders', 'Decorative Bowls', 'Pots'],
  'Gourmet & Specials': ['Gift Sets', 'Chef Specials', 'Limited Editions']
};

/* ---------- Nav: Collections mega menu ----------
   An empty list [] means the collection has no sub-collections. */
const COLLECTION_MENU = {
  'Edgile':            ['Edgile Hues', 'Edgile Roots', 'Edgile Lines', 'Edgile Yin Yang', 'Edgile Ombre'],
  'Flourish':          [],
  'Eterna':            ['Sub-collection 01', 'Sub-collection 02', 'Sub-collection 03'],
  'Jasmine':           ['Sub-collection 01', 'Sub-collection 02', 'Sub-collection 03'],
  'Calendula':         [],
  'Crescendo':         [],
  'Everbloom':         [],
  'The First Sunrise': [],
  'Birds of Paradise': []
};

/* ---------- Home header plates ----------
   Positions come from the Figma artboard (1920 px wide, header starts under the nav).
   x / y / w / h = plate box in px, label = collection shown under the plate.
   order = the order the plates appear in (1 = first). */
const HERO_PLATES = [
  { img: 'plate-9', x: 341,  y: 242, w: 212, h: 212, label: 'TIMBER',       order: 1 },
  { img: 'plate-1', x: 854,  y: 329, w: 228, h: 235, label: 'TIMBER',       order: 2 },
  { img: 'plate-3', x: 1325, y: 287, w: 281, h: 272, label: 'SUMMER PARTY', order: 3 },
  { img: 'plate-8', x: -111, y: 242, w: 282, h: 271, label: 'TIMBER',       order: 4 },
  { img: 'plate-7', x: 1776, y: 218, w: 288, h: 288, label: 'SUMMER PARTY', order: 5 },
  { img: 'plate-6', x: 552,  y: 641, w: 334, h: 221, label: 'TIMBER',       order: 6 },
  { img: 'plate-2', x: 1121, y: 677, w: 193, h: 209, label: 'POOL',         order: 7 },
  { img: 'plate-4', x: 90,   y: 653, w: 242, h: 242, label: 'TIMBER',       order: 8 },
  { img: 'plate-5', x: 1597, y: 694, w: 248, h: 248, label: 'POOL',         order: 9 }
];

/* Info card shown when you hover a plate's circle */
const COLLECTION_INFO = {
  'TIMBER':       { pieces: '23 Pieces', text: 'Small paragraph about the collection from collection details page.', photo: 'assets/photos/card-timber.webp' },
  'POOL':         { pieces: '24 Pieces', text: 'Small paragraph about the collection from collection details page.', photo: null },
  'SUMMER PARTY': { pieces: '8 Pieces',  text: 'Small paragraph about the collection from collection details page.', photo: null }
};

/* ---------- Home sections ---------- */
const SPECIAL = [
  { img: 'special-1', name: 'COLLECTION NAME' },
  { img: 'special-2', name: 'COLLECTION NAME' },
  { img: 'special-3', name: 'COLLECTION NAME' },
  { img: 'special-4', name: 'COLLECTION NAME' },
  { img: 'special-5', name: 'COLLECTION NAME' },
  { img: 'special-6', name: 'COLLECTION NAME' }
];
const DONT_MISS = [
  { img: 'dontmiss-1', name: 'COLLECTION NAME' },
  { img: 'dontmiss-2', name: 'COLLECTION NAME' },
  { img: 'dontmiss-3', name: 'COLLECTION NAME' }
];
const CLIENT_LOGOS = [
  '01-atlas-resorts', '02-saffron-and-salt', '03-casa-verde', '04-the-copper-spoon', '05-lumen-hotels',
  '06-maree-bistro', '07-oakline-cafe', '08-solace-suites', '09-ember-kitchen', '10-palm-and-pine'
];

/* ---------- Products listing (Dinnerware) ---------- */
const PRODUCTS = [
  { img: 'list-1', name: 'Rim Plates', meta: 'Edgile - Edgile hues - Dinner', size: '21cm' },
  { img: 'list-2', name: 'Rim Plates', meta: 'Edgile - Edgile hues - Dinner', size: '21cm' },
  { img: 'list-3', name: 'Rim Plates', meta: 'Edgile - Edgile hues - Dinner', size: '21cm' },
  { img: 'list-4', name: 'Rim Plates', meta: 'Edgile - Edgile hues - Dinner', size: '21cm' },
  { img: 'list-5', name: 'Rim Plates', meta: 'Edgile - Edgile hues - Dinner', size: '21cm' },
  { img: 'list-6', name: 'Rim Plates', meta: 'Edgile - Edgile hues - Dinner', size: '21cm' },
  { img: 'list-7', name: 'Rim Plates', meta: 'Edgile - Edgile hues - Dinner', size: '21cm' },
  { img: 'list-8', name: 'Rim Plates', meta: 'Edgile - Edgile hues - Dinner', size: '21cm' },
  { img: 'list-9', name: 'Rim Plates', meta: 'Edgile - Edgile hues - Dinner', size: '21cm' }
];

/* Sidebar filters. checked = ticked on load. more = items hidden behind "Show 3 more". */
const FILTERS = [
  { title: 'Collections', items: ['Edgile', 'Jasmine', 'Eterna', 'Calendula', 'Crescendo', 'Everbloom', 'The first sunrise', 'Birds of Paradise'], checked: ['Edgile'] },
  { title: 'Sub-Collections', items: ['Edgile Hues', 'Edgile Lines', 'Edgile Yin Yang', 'Edgile Ombre'], checked: ['Edgile Hues'] },
  { title: 'Hospitality use', items: ['Fine Dining', 'Speciality Dining', 'Casual Dining', 'Cafe', 'Banquet'], more: ['Room Service', 'Buffet', 'Outdoor'], checked: ['Fine Dining'] },
  { title: 'Product item', items: ['Dinner plate rim', 'Dinner plate coupe', 'Dessert', 'Bowl', 'Breakfast plate'], more: ['Side plate', 'Soup plate', 'Charger'], checked: ['Dinner plate coupe'] },
  { title: 'Diameter', items: ['Up to 17 cm', '21 - 22.5 cm', '24 - 25 cm', '27 - 29 cm'], more: ['30 - 32 cm', '33 - 35 cm', '36 cm +'], checked: ['Up to 17 cm'] },
  { title: 'Color', items: ['Sunset red', 'Deep indigo', 'Sage green', 'Olive'], checked: [], closed: true },
  { title: 'Finish', items: ['Matte', 'Glossy'], checked: [], closed: true }
];

/* ---------- Product details ---------- */
const PRODUCT_DETAIL = {
  photos: ['detail-main', 'thumb-1', 'thumb-2', 'thumb-3', 'thumb-4'],
  colors: [
    { name: 'Sunset red',  hex: '#AC0101' },
    { name: 'Deep indigo', hex: '#20095E' },
    { name: 'Sage green',  hex: '#418667' },
    { name: 'Olive',       hex: '#BAC48A' }
  ],
  sizes: ['Up to 17 cm', '21 - 22.5 cm', '24 - 25 cm', '27 - 29 cm'],
  finishes: ['Matte', 'Glossy'],
  specs: [
    ['Collection', 'Edgile'], ['Sub-collection', 'Edgile  Hues'], ['Type', 'Plate'], ['Hospitality', 'Dinnerware'],
    ['Shape', 'Rim'], ['Diameter', 'up to 17 cm'], ['Capacity', 'Not specified'], ['Finish', 'Matte'], ['Surface techniques', 'from data']
  ]
};
