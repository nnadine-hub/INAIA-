INAIA — website (3 pages)
=========================

Run it
  Double-click index.html, or open the folder in VS Code and use "Live Server".

Pages
  index.html     Home
  products.html  Dinnerware listing (filters, chips, sort)
  product.html   Product details (gallery, colour, size, finish, specifications)

Files
  css/style.css        all styling (brand colours are at the top in :root)
  js/data.js           all content: menus, header plates, cards, products, filters, specs  <- edit here
  js/main.js           animations and interactions
  assets/logo.svg      INAIA logo
  assets/plates/       header plates (transparent .webp)
  assets/photos/       home page photos
  assets/products/     listing + product details photos
  assets/clients/      client logos (placeholders)

Fonts
  Paragraphs: DM Sans (Google Fonts), works everywhere.
  Titles: Larken. Adobe only lets Larken load on websites you list in your Adobe Fonts account:
    1. Go to fonts.adobe.com > Larken > "Add to Web Project". Name it INAIA, tick the weights
       (Light, Regular, Medium) and create it.
    2. In the project settings add your domains: your website domain, plus  localhost  and
       127.0.0.1  for testing.
    3. Copy the <link ...typekit.net/XXXXXXX.css> it gives you and paste it in the <head> of
       index.html, products.html and product.html (look for the "LARKEN" comment).
    4. Open the site with VS Code "Live Server" (http://127.0.0.1:5500). Adobe web fonts do not
       load when you double-click the file (file://).
  On your own Mac, if Larken is active in Creative Cloud, the pages also try to use it directly.

Home header animation
  1. The title slides in line by line.
  2. When the title is finished, the plates pop in one by one in their places, each with its name.
  3. The circles pop in and pulse. Hover a circle to see the collection card.
  The plates stay still. They only turn slowly when you hover them.
  - Order the plates pop in:     "order" in HERO_PLATES (js/data.js)
  - Plate positions:             x / y / w / h in HERO_PLATES (Figma pixels, 1920 wide)
  - Card text per collection:    COLLECTION_INFO (js/data.js)
  - Speed:                       TITLE_TIME and PLATE_GAP at the top of the header code in js/main.js

Nav menus
  Hover Products or Collections. Hovering an item in the first column changes the second.
  Edit the items in PRODUCT_MENU and COLLECTION_MENU (js/data.js).
  A collection with [] has no sub-collections, so its second column stays empty.

Placeholders to replace
  - Types for every category except Dinnerware, and Eterna / Jasmine sub-collections
  - "COLLECTION NAME" titles, piece counts, card paragraphs, product texts
  - Client logos (fictional placeholders)

Motion is switched off automatically for visitors who turn on "reduce motion" on their device.
