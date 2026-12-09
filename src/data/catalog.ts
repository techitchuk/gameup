export type CategoryId =
  | "topicals"
  | "mushrooms"
  | "superfoods"
  | "apparel"
  | "accessories";

export type Review = {
  slug: string;
  name: string;
  when: string;
  stars: number;
  text: string;
};

export type Product = {
  slug: string;
  name: string;
  price: number;
  compareAt?: number;
  inStock: boolean;
  stockNote?: string;
  category: CategoryId;
  featured?: boolean;
  order: number;
  rating?: number;
  reviewCount?: number;
  blurb: string;
  story: string;
  ingredients?: string;
  images: string[];
  sizes?: string[];
  colors?: { name: string; image: string }[];
  cbdMg?: number;
  facts?: { label: string; value: string }[];
};

export const CATEGORIES: { id: CategoryId | "all"; label: string; line: string }[] = [
  { id: "all", label: "All", line: "The public catalog, in one grid." },
  { id: "topicals", label: "CBD Topicals", line: "The balm, the 3-pack, the freeze gel." },
  { id: "mushrooms", label: "Mushrooms", line: "1,000 mg spagyric tinctures." },
  { id: "superfoods", label: "Superfoods", line: "Greens and adaptogen gummies." },
  { id: "apparel", label: "Apparel", line: "Tees and the PSD collab." },
  { id: "accessories", label: "Accessories", line: "The shaker." },
];

export const products: Product[] = [
  {
    slug: "power-balm-9200mg-ultra-strength-cbd-pain-balm",
    name: "POWER BALM™ Ultra Strength CBD Pain Balm",
    price: 7999,
    inStock: true,
    stockNote: "In stock",
    category: "topicals",
    featured: true,
    order: 1,
    rating: 4.83,
    reviewCount: 386,
    cbdMg: 9200,
    blurb: "9,200 mg CBD isolate. Mentholated. One tin.",
    story:
      "All-natural mentholated balm built to do one job: take the edge off real pain. 9,200 mg of premium organic hemp CBD isolate in coconut oil, organic beeswax, and menthol. The tin is the size of a hockey puck — 2.82 fl oz (80 g) — and it is made in the USA.",
    ingredients:
      "Natural coconut oil, hemp (CBD) extract, menthol, organic beeswax, and other essential oils for fragrance.",
    images: [
      "/media/power-balm.jpg",
      "/media/power-balm-open.jpg",
      "/media/power-balm-angle.png",
      "/media/vanessa.webp",
    ],
    facts: [
      { label: "CBD", value: "9,200 mg isolate" },
      { label: "Size", value: "2.82 fl oz · 80 g" },
      { label: "Feel", value: "Mentholated cooling" },
      { label: "Made", value: "United States" },
    ],
  },
  {
    slug: "power-balm-9200mg-ultra-strength-cbd-pain-balm-3-pack",
    name: "POWER BALM™ 3-Pack",
    price: 20900,
    compareAt: 23997,
    inStock: true,
    stockNote: "Only 26 left",
    category: "topicals",
    featured: true,
    order: 2,
    cbdMg: 27600,
    blurb: "Three tins. Save $30.",
    story:
      "Three tins of the same 9,200 mg formula. $209 instead of $239.97 — $30 off, and a lower price per gram than buying one.",
    ingredients:
      "Natural coconut oil, hemp (CBD) extract, menthol, organic beeswax, and other essential oils for fragrance.",
    images: ["/media/power-3pack.png", "/media/power-balm.jpg"],
    facts: [
      { label: "CBD", value: "27,600 mg total" },
      { label: "Count", value: "3 × 80 g tins" },
      { label: "Save", value: "$30 vs singles" },
      { label: "Made", value: "United States" },
    ],
  },
  {
    slug: "2000mg-cbd-freeze-gel",
    name: "2,000 mg CBD Freeze Gel Roll-On",
    price: 3499,
    compareAt: 4999,
    inStock: false,
    stockNote: "Out of stock",
    category: "topicals",
    featured: true,
    order: 3,
    rating: 5,
    reviewCount: 11,
    cbdMg: 2000,
    blurb: "Roll-on freeze gel. On sale, sold through.",
    story:
      "A 2,000 mg CBD roll-on with menthol for a colder hit than the balm. Listed at $34.99, down from $49.99. Out of stock on the live catalog — shown here so the gap is obvious, not hidden in a menu.",
    images: ["/media/freeze.jpg"],
    facts: [
      { label: "CBD", value: "2,000 mg" },
      { label: "Format", value: "Roll-on gel" },
      { label: "Feel", value: "Menthol freeze" },
      { label: "Status", value: "Out of stock" },
    ],
  },
  {
    slug: "greens-health-superfood",
    name: "Greens Health Superfood Mix",
    price: 3899,
    inStock: true,
    stockNote: "In stock",
    category: "superfoods",
    featured: true,
    order: 4,
    rating: 5,
    reviewCount: 16,
    blurb: "Raspberry lemonade. 30 servings.",
    story:
      "A daily scoop of whole-food greens, prebiotic fiber, antioxidants, and adaptogens. Raspberry lemonade. About 7.1 g per scoop, 30 servings. Non-GMO, third-party tested, made in an FDA-registered lab with cGMP, ISO 9001, and ISO 22716 certifications.",
    ingredients:
      "Wholefood and prebiotic blend (wheat grass juice, inulin, barley grass, alfalfa, spirulina, spinach, chlorella, broccoli), antioxidant blend (pomegranate, açaí, moringa, carrot, beet, raspberry, rose hips, pineapple, goji, acerola), and maca root.",
    images: ["/media/greens.webp"],
    facts: [
      { label: "Flavor", value: "Raspberry lemonade" },
      { label: "Servings", value: "30" },
      { label: "Scoop", value: "About 7.1 g" },
      { label: "Diet", value: "Non-GMO" },
    ],
  },
  {
    slug: "1000mg-cordyceps-mushroom-spagyric-tincture",
    name: "1,000 mg Cordyceps Tincture",
    price: 3699,
    inStock: true,
    stockNote: "In stock",
    category: "mushrooms",
    featured: true,
    order: 5,
    rating: 5,
    reviewCount: 10,
    blurb: "The one mushroom tincture still in stock.",
    story:
      "Spagyric cordyceps tincture, 1,000 mg. Traditionally used around oxygen use, natural energy, and kidney and liver function. Ethically wild-harvested or cultivated in North America. This is the only mushroom tincture currently in stock.",
    images: ["/media/cordyceps.jpg"],
    facts: [
      { label: "Dose", value: "1,000 mg" },
      { label: "Style", value: "Spagyric tincture" },
      { label: "Source", value: "North America" },
      { label: "Status", value: "In stock" },
    ],
  },
  {
    slug: "1000mg-lions-mane-mushroom-spagyric-tincture",
    name: "1,000 mg Lion’s Mane Tincture",
    price: 3499,
    inStock: false,
    category: "mushrooms",
    order: 6,
    rating: 5,
    reviewCount: 16,
    blurb: "Out of stock.",
    story:
      "Lion’s mane spagyric tincture, 1,000 mg. Traditionally taken as a tonic through physical and mental stress. Ethically wild-harvested or cultivated. Out of stock.",
    images: ["/media/lions.jpg"],
  },
  {
    slug: "1000mg-reishi-mushroom-spagyric-tincture",
    name: "1,000 mg Reishi Tincture",
    price: 3499,
    inStock: false,
    category: "mushrooms",
    order: 7,
    rating: 5,
    reviewCount: 9,
    blurb: "Out of stock.",
    story:
      "Reishi spagyric tincture, 1,000 mg. A long-used tonic associated with calm, immune balance, and everyday vitality. Out of stock.",
    images: ["/media/reishi.jpg"],
  },
  {
    slug: "1000mg-chaga-mushroom-spagyric-tincture",
    name: "1,000 mg Chaga Tincture",
    price: 3499,
    inStock: false,
    category: "mushrooms",
    order: 8,
    rating: 5,
    reviewCount: 3,
    blurb: "Out of stock.",
    story:
      "Chaga spagyric tincture, 1,000 mg. Traditionally used for immune support and oxidative stress, often from birch-grown fruiting bodies. Out of stock.",
    images: ["/media/chaga.jpg"],
  },
  {
    slug: "1000mg-maitake-mushroom-spagyric-tincture",
    name: "1,000 mg Maitake Tincture",
    price: 3499,
    inStock: false,
    category: "mushrooms",
    order: 9,
    rating: 5,
    reviewCount: 2,
    blurb: "Out of stock.",
    story:
      "Maitake spagyric tincture, 1,000 mg. A Japanese adaptogen tonic traditionally tied to immune strength and metabolic balance. Out of stock.",
    images: ["/media/maitake.jpg"],
  },
  {
    slug: "1000mg-shiitake-mushroom-spagyric-tincture",
    name: "1,000 mg Shiitake Tincture",
    price: 3499,
    inStock: false,
    category: "mushrooms",
    order: 10,
    rating: 5,
    reviewCount: 2,
    blurb: "Out of stock.",
    story:
      "Shiitake spagyric tincture, 1,000 mg. Traditionally used for liver and immune support. Out of stock.",
    images: ["/media/shiitake.jpg"],
  },
  {
    slug: "1000mg-turkey-tail-mushroom-spagyric-tincture",
    name: "1,000 mg Turkey Tail Tincture",
    price: 3499,
    inStock: false,
    category: "mushrooms",
    order: 11,
    rating: 5,
    reviewCount: 2,
    blurb: "Out of stock.",
    story:
      "Turkey tail spagyric tincture, 1,000 mg. Traditionally used for immune and genitourinary support. Out of stock.",
    images: ["/media/turkey.jpg"],
  },
  {
    slug: "shroom-stack",
    name: "Shroom Stack",
    price: 19500,
    compareAt: 24693,
    inStock: false,
    category: "mushrooms",
    order: 12,
    rating: 5,
    reviewCount: 1,
    blurb: "All seven tinctures. Was $246.93.",
    story:
      "The full mushroom set: cordyceps, lion’s mane, reishi, shiitake, maitake, chaga, and turkey tail. About 20% off the singles. Out of stock.",
    images: ["/media/shroom-stack.jpg"],
  },
  {
    slug: "ashwagandha-root-gummies",
    name: "Ashwagandha Root Gummies",
    price: 2299,
    inStock: false,
    category: "superfoods",
    order: 13,
    rating: 5,
    reviewCount: 2,
    blurb: "Adaptogen gummies. Out of stock.",
    story:
      "Ashwagandha root gummies made with a withanolides extract. An adaptogen people use for stress and recovery. Out of stock.",
    images: ["/media/ashwa.jpg"],
  },
  {
    slug: "game-up-t-shirt",
    name: "GAME UP® T-Shirt",
    price: 2499,
    inStock: true,
    category: "apparel",
    order: 14,
    rating: 5,
    reviewCount: 3,
    blurb: "Wordmark tee. 60% cotton, 40% poly.",
    story:
      "The main logo tee. 60% cotton, 40% polyester. Black or white, S through 2XL.",
    images: ["/media/tee-logo-black.jpg", "/media/tee-logo-white.jpg", "/media/nick.jpg"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: [
      { name: "Black", image: "/media/tee-logo-black.jpg" },
      { name: "White", image: "/media/tee-logo-white.jpg" },
    ],
  },
  {
    slug: "game-up-g-t-shirt",
    name: "GAME UP® G T-Shirt",
    price: 2499,
    inStock: true,
    category: "apparel",
    order: 15,
    rating: 5,
    reviewCount: 1,
    blurb: "The G mark. Same blend.",
    story: "G-logo tee. 60% cotton, 40% polyester. Black or white, S through 2XL.",
    images: ["/media/tee-g-black.jpg", "/media/tee-g-white.jpg"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: [
      { name: "Black", image: "/media/tee-g-black.jpg" },
      { name: "White", image: "/media/tee-g-white.jpg" },
    ],
  },
  {
    slug: "plant-based-t-shirt",
    name: "GAME UP® Plant-based T-Shirt",
    price: 2499,
    inStock: true,
    category: "apparel",
    order: 16,
    rating: 5,
    reviewCount: 1,
    blurb: "Plant-based wordmark.",
    story: "The plant-based tee. Black or white, S through 2XL.",
    images: ["/media/tee-plant.jpg"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: [{ name: "Black", image: "/media/tee-plant.jpg" }, { name: "White", image: "/media/tee-plant.jpg" }],
  },
  {
    slug: "mens-psd-x-game-up-boxer-briefs",
    name: "Men’s PSD® × GAME UP® Boxer Briefs",
    price: 3499,
    inStock: true,
    category: "apparel",
    order: 17,
    blurb: "PSD collab. Green or black.",
    story: "The PSD collaboration brief. Green or black, sizes S–XL. Grab them while the run lasts.",
    images: ["/media/boxers-green.jpg", "/media/boxers-black.jpg"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Green", image: "/media/boxers-green.jpg" },
      { name: "Black", image: "/media/boxers-black.jpg" },
    ],
  },
  {
    slug: "game-up-shaker-bottle",
    name: "GAME UP® Shaker Bottle",
    price: 1299,
    inStock: true,
    category: "accessories",
    order: 18,
    rating: 5,
    reviewCount: 2,
    blurb: "Bottle plus spiral ball.",
    story: "Branded shaker for the greens, with a spiral mixing ball.",
    images: ["/media/shaker.jpg", "/media/nate.jpg"],
  },
];

export const reviews: Review[] = [
  {
    slug: "power-balm-9200mg-ultra-strength-cbd-pain-balm",
    name: "Tara N.",
    when: "Dec 2023",
    stars: 5,
    text: "Smells like menthol and power.",
  },
  {
    slug: "power-balm-9200mg-ultra-strength-cbd-pain-balm",
    name: "Victor",
    when: "Nov 2023",
    stars: 5,
    text: "Helps with the pain from my bulging disc without making me drowsy.",
  },
  {
    slug: "power-balm-9200mg-ultra-strength-cbd-pain-balm",
    name: "Jason D.",
    when: "Nov 2023",
    stars: 5,
    text: "This stuff is my new gym bag essential.",
  },
  {
    slug: "power-balm-9200mg-ultra-strength-cbd-pain-balm",
    name: "Jenna G.",
    when: "Nov 2023",
    stars: 5,
    text: "Got this as a gift and now I’m hooked.",
  },
  {
    slug: "power-balm-9200mg-ultra-strength-cbd-pain-balm",
    name: "Mrs Resendiz",
    when: "Oct 2023",
    stars: 5,
    text: "Chronic lower back pain. After using this, it’s gone.",
  },
  {
    slug: "power-balm-9200mg-ultra-strength-cbd-pain-balm",
    name: "JT",
    when: "Jul 2020",
    stars: 5,
    text: "This balm is the real deal.",
  },
  {
    slug: "greens-health-superfood",
    name: "Customer",
    when: "Vegas",
    stars: 5,
    text: "Came in for a UFC card, left with the balm and the greens. Customer for life.",
  },
];

/** Published comparison from the current site. Not re-tested here. */
export const knockout = [
  { brand: "GAME UP®", product: "POWER BALM™", mg: "9,200 mg", size: "2 oz", price: "$79.99", per: 8.69, ours: true },
  { brand: "Joy Organics", product: "CBD Sports Cream", mg: "1,000 mg", size: "4 oz", price: "$83.92", per: 83.92, ours: false },
  { brand: "Aspen Green", product: "Relief Cooling Cream", mg: "1,000 mg", size: "2 oz", price: "$89.99", per: 89.99, ours: false },
  { brand: "Soul CBD", product: "Rapid Relief Cream", mg: "1,500 mg", size: "3.4 oz", price: "$75.00", per: 50, ours: false },
  { brand: "CBDistillery", product: "500 mg Balm", mg: "500 mg", size: "1 oz", price: "$50.00", per: 100, ours: false },
  { brand: "Sunmed", product: "Relief Cream", mg: "2,000 mg", size: "2 oz", price: "$135.00", per: 67.5, ours: false },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function productsIn(category: CategoryId | "all") {
  const list = category === "all" ? products : products.filter((product) => product.category === category);
  return list.slice().sort((a, b) => a.order - b.order);
}

export function reviewsFor(slug: string) {
  return reviews.filter((review) => review.slug === slug);
}

export const SHIPPING_CENTS = 400;
export const FREE_SHIPPING_CENTS = 9900;
