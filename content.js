/* =========================================================
   PROJECT SARAE — DEFAULT SITE CONTENT
   Every text, photo, price and add-on on the site starts with
   the defaults below. You change them in your admin page
   (admin.html → Site content / Pricing & add-ons). Anything you
   save there replaces the default; clearing a field brings the
   default back. You never need to edit this file.
   ========================================================= */
window.SITE_CONTENT = {

  /* ---------- Simple text + photo fields ---------- */
  fields: [
    // Homepage: top of the page
    { key: "announce_text", group: "home_top", label: "Announcement bar (top of homepage)", type: "text",
      def: "Websites for every kind of business from $5/month · Nothing due until it’s done" },
    { key: "announce_link", group: "home_top", label: "Announcement bar link text", type: "text", def: "See plans" },
    { key: "hero_photo", group: "home_top", label: "Background photo (top of homepage)", type: "image", def: "images/hero.jpg" },
    { key: "hero_photo_2", group: "home_top", label: "Slideshow photo 2 (optional)", type: "image", def: "" },
    { key: "hero_photo_3", group: "home_top", label: "Slideshow photo 3 (optional)", type: "image", def: "" },
    { key: "hero_photo_4", group: "home_top", label: "Slideshow photo 4 (optional)", type: "image", def: "" },
    { key: "hero_kicker", group: "home_top", label: "Small line above the heading", type: "text", def: "Websites for every kind of business · From $5 a month" },
    { key: "hero_title", group: "home_top", label: "Heading", type: "text", def: "A website that books customers for you." },
    { key: "hero_sub", group: "home_top", label: "Subheading (what we do)", type: "textarea",
      def: "You’re busy running your business. We design a website that takes bookings around the clock and helps new customers find you on Google, so you spend less time answering calls and more time doing the work. No ridiculous prices: plans start at $5 a month, and nothing is due until your site is done." },
    { key: "hero_cta", group: "home_top", label: "Button text", type: "text", def: "See plans from $5/mo" },
    { key: "owner_title", group: "home_top", label: "Owner card heading (right side of the photo)", type: "text", def: "Hi, I’m Anya." },
    { key: "owner_text", group: "home_top", label: "Owner card text", type: "textarea",
      def: "I build every Project Sarae site myself, for businesses of every kind." },

    // Homepage: live demo
    { key: "demo_eyebrow", group: "home_demo", label: "Small line above the demo heading", type: "text", def: "Live demo" },
    { key: "demo_title", group: "home_demo", label: "Demo heading", type: "text", def: "See what we can build for you." },
    { key: "demo_sub", group: "home_demo", label: "Demo description", type: "textarea",
      def: "These are real, working sites. Click the laptop screen to scroll, browse, and even try booking an appointment." },
    { key: "benefits_title", group: "home_demo", label: "Side panel heading", type: "text", def: "When you work with us" },

    // Homepage: reviews + closing
    { key: "who_photo", group: "home_end", label: "Photo in the “What it’s costing you” card", type: "image", def: "images/hero.jpg" },
    { key: "who_note", group: "home_end", label: "Text in the “What it’s costing you” card", type: "text",
      def: "Your website works while you don’t: taking bookings, questions, and payments around the clock." },
    { key: "reviews_title", group: "home_end", label: "Reviews heading", type: "text", def: "What clients say." },
    { key: "reviews_sub", group: "home_end", label: "Reviews description", type: "text",
      def: "Honest feedback from the businesses we’ve worked with." },
    { key: "about_photo", group: "home_end", label: "About me photo", type: "image", def: "images/anya-photo.jpg" },
    { key: "about_title", group: "home_end", label: "About me heading", type: "text", def: "Hi, I’m Anya." },
    { key: "about_text", group: "home_end", label: "About me text", type: "textarea",
      def: "I’m the owner of Project Sarae, based in Huntsville, Alabama. I started it to help businesses of every kind save time and make more money with a website that works for them, without charging a ridiculous amount." },
    { key: "closer_title", group: "home_end", label: "Closing heading", type: "text", def: "Fair prices. Real help." },
    { key: "closer_text", group: "home_end", label: "Closing text", type: "textarea",
      def: "Our goal is simple: help businesses of every kind save time and make more money, without charging a ridiculous amount. Pick a plan, answer a few quick questions, and nothing is due until your site is done." },

    // Pricing page
    { key: "pricing_eyebrow", group: "pricing", label: "Small line above the heading", type: "text", def: "Simple, honest pricing" },
    { key: "pricing_title", group: "pricing", label: "Heading", type: "text", def: "Pricing." },
    { key: "pricing_sub", group: "pricing", label: "Description", type: "textarea",
      def: "Low monthly prices, and nothing is due until your site is done. Pick the plan that fits how many pages you need." },
    { key: "addons_title", group: "pricing", label: "Add-ons heading", type: "text", def: "Add-on services." },
    { key: "addons_sub", group: "pricing", label: "Add-ons description", type: "textarea",
      def: "Optional extras that run every month. Cancel anytime. Mention the ones you want in your answers." },

    // Booking page
    { key: "book_eyebrow", group: "book", label: "Small line above the heading", type: "text", def: "Free consultation" },
    { key: "book_title", group: "book", label: "Heading", type: "text", def: "Book a Zoom meeting." },
    { key: "book_sub", group: "book", label: "Description", type: "textarea",
      def: "Pick a time that works for you. We’ll talk about your business, what your site needs, and which plan fits. No pressure." }
  ],

  groups: {
    home_top: "Homepage: top section",
    home_demo: "Homepage: live demo",
    home_end: "Homepage: reviews & closing",
    pricing: "Pricing page",
    book: "Booking page"
  },

  /* ---------- Sliding services bar (under the top section) ---------- */
  ticker: [
    "Custom website design", "Online booking", "Found on Google", "Mobile-friendly",
    "Contact forms & maps", "Photo galleries", "Online payments", "From $5 a month",
    "Pay when it’s done"
  ],

  /* ---------- Benefits beside the laptop demo ---------- */
  benefits: [
    { title: "Bookings while you work", text: "Customers pick a time and book themselves, day or night, so you stop stopping work to answer the phone." },
    { title: "Found on Google", text: "Your site is set up so people searching nearby can find you before a competitor." },
    { title: "Designed around your business", text: "Your colors, photos, services, and prices. Never a template that looks like everyone else’s." },
    { title: "Nothing due until it’s done", text: "No deposit. You see your finished site first, then your monthly plan starts. Cancel anytime." },
    { title: "Prices that make sense", text: "From $5 a month. We’d rather help a business grow than charge a ridiculous amount." }
  ],

  /* ---------- Live demos shown in the laptop ---------- */
  demos: [
    { name: "Your Salon — Book Online", label: "Hair salon · Business plan",
      url: "https://anya-inbusiness19.github.io/salon-demo/",
      text: "A full salon site with stylist menus, step-by-step online booking, a live chat helper, and smooth animations." }
  ],

  /* ---------- Pricing ---------- */
  pay_when_done: true,   /* true = monthly plans, first payment only after the site is done; monthly-only (no yearly toggle) */
  setup_fee: 0,
  setup_fee_text: "A one-time fee that covers designing, building, and launching your site. Paid once at checkout, then just your monthly plan.",

  plans: [
    { key: "starter", name: "Starter", monthly: 5, yearly: 50, pages: "1–3 pages", badge: "",
      features: ["1–3 pages", "Online booking", "Appointment reminders", "FAQ section", "Services & prices", "Photo gallery & reviews", "Contact form & Google Maps", "Mobile-friendly design"] },
    { key: "business", name: "Business", monthly: 10, yearly: 100, pages: "4–6 pages", badge: "Most popular",
      features: ["4–6 pages", "Everything in Starter", "SEO setup so you show up on Google", "Google Business Profile setup", "Weekly reports"] },
    { key: "pro", name: "Pro", monthly: 15, yearly: 150, pages: "7–10 pages", badge: "",
      features: ["7–10 pages", "Everything in Business", "Online payments", "Online store", "Customer accounts / member area", "Priority build"] }
  ],

  /* unit: "one-time", "month", or "setup" (one-time setup) */
  /* Only services that cost us money to run. Price = Brevo Starter ($9/mo) + $5. */
  addons: [
    { key: "addon_followups", name: "Review requests & follow-ups", text: "Automatic emails asking happy customers for a review, plus follow-ups for anyone who reached out but didn’t book.", price: 14, unit: "month" },
    { key: "addon_winback", name: "Win back past clients", text: "“We miss you” emails with your offer, sent to clients who haven’t been back in a while.", price: 14, unit: "month" }
  ]
};

