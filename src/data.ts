export type Product = {
  id: string;
  name: string;
  brand: string;
  category: "interior" | "exterior" | "waterproof" | "primer" | "tools";
  categories: string[];
  price: number;
  priceRange: string;
  unit: string;
  rating: number;
  reviews: number;
  image: string;
  tag?: string;
  color: string; // accent color for card
};

export type BrandPartner = {
  name: string;
  logo: string;
  badge: string;
  note: string;
};

export const products: Product[] = [
  {
    id: "indigo-premium-interior",
    name: "Premium Interior Emulsion",
    brand: "Indigo Paints",
    category: "interior",
    categories: ["interior"],
    price: 1200,
    priceRange: "₹1,200 – ₹2,500",
    unit: "/ litre",
    rating: 5,
    reviews: 48,
    image:
      "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRVVbelpBVP4xkYTaYmUJjXR2S5p8Mq7u41YDhcSPMDm-sMp3VsrL6kHK5nkble3MsYXhVq7fIs7u1DnRSjkzcGj24-kBsrta3YNQ39zCOOML4gx3JBEm2PeQ&usqp=CAc",
    tag: "Bestseller",
    color: "from-blue-500/20 to-indigo-500/10",
  },
  {
    id: "birla-opus-premium",
    name: "Birla Opus Premium Paint",
    brand: "Birla Opus",
    category: "interior",
    categories: ["interior", "exterior"],
    price: 800,
    priceRange: "₹800 – ₹1,800",
    unit: "/ litre",
    rating: 5,
    reviews: 63,
    image:
      "https://m.media-amazon.com/images/I/517WCw5q1oL._SX679_.jpg",
    tag: "New Arrival",
    color: "from-orange-500/20 to-rose-500/10",
  },
  {
    id: "ace-exterior",
    name: "Ace Exterior Emulsion",
    brand: "Asian Paints",
    category: "exterior",
    categories: ["exterior"],
    price: 900,
    priceRange: "₹900 – ₹2,200",
    unit: "/ litre",
    rating: 4,
    reviews: 37,
    image:
      "https://m.media-amazon.com/images/I/512hJqrpDVL._AC_UF894,1000_QL80_.jpg",
    color: "from-emerald-500/20 to-teal-500/10",
  },
  {
    id: "asianshield-waterproof-coating",
    name: "Weather Shield Waterproof Coating",
    brand: "Asian Paints",
    category: "waterproof",
    categories: ["waterproof"],
    price: 420,
    priceRange: "₹420 – ₹1,400",
    unit: "/ litre",
    rating: 5,
    reviews: 76,
    image: "/images/waterproof-coating.png",
    tag: "Top Rated",
    color: "from-sky-500/20 to-blue-500/10",
  },
  {
    id: "birla-white-putty",
    name: "Birla White Wall Putty",
    brand: "Birla White",
    category: "primer",
    categories: ["primer"],
    price: 500,
    priceRange: "₹500 – ₹1,500",
    unit: "/ bag",
    rating: 4,
    reviews: 51,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4GrIkkYNb0cDxFXlnaSMQIjAxC3Q1-Jno9Q&s",
    color: "from-slate-300/30 to-slate-500/10",
  },
  {
    id: "asian-interior-primer",
    name: "Interior Wall Primer",
    brand: "Asian Paints",
    category: "primer",
    categories: ["primer"],
    price: 250,
    priceRange: "₹250 – ₹800",
    unit: "/ litre",
    rating: 4,
    reviews: 29,
    image:
      "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQALJGrATkrU2dEkikK2BsBq19JoUOHLYLjQwlB-P29np_7-bEXdRwsgzr7va2Gxdanj8ZDeJHZj7fnp4XM5asbAePZJjD0FO2Cr0LfNqU7eG6vR_NzjiQRvMXZbQZY4afTjWPPsU8&usqp=CAc",
    color: "from-violet-500/20 to-fuchsia-500/10",
  },

  {
    id: "dr-fixit-waterproof-powder",
    name: "Waterproofing Powder",
    brand: "Dr. Fixit",
    category: "waterproof",
    categories: ["waterproof"],
    price: 390,
    priceRange: "₹390 – ₹1,250",
    unit: "/ kg",
    rating: 5,
    reviews: 84,
    image: "/images/waterproof-coating.png",
    tag: "Top Rated",
    color: "from-sky-500/20 to-cyan-500/10",
  },
  {
    id: "berger-easy-clean",
    name: "Easy Clean Interior Emulsion",
    brand: "Berger Paints",
    category: "interior",
    categories: ["interior"],
    price: 980,
    priceRange: "₹980 – ₹2,300",
    unit: "/ litre",
    rating: 4,
    reviews: 57,
    image: "/images/berger-paint-product.png",
    tag: "Popular",
    color: "from-rose-500/20 to-orange-500/10",
  },
  {
    id: "dulux-weathershield",
    name: "Weathershield Exterior Paint",
    brand: "Dulux Paints",
    category: "exterior",
    categories: ["exterior"],
    price: 1120,
    priceRange: "₹1,120 – ₹2,800",
    unit: "/ litre",
    rating: 5,
    reviews: 46,
    image: "/images/dulux-paint-product.png",
    tag: "Premium",
    color: "from-blue-500/20 to-yellow-500/10",
  },

  // ================== TOOLS & FEVICOL SECTION ==================
  {
    id: "fevicol-sh",
    name: "Fevicol SH Adhesive",
    brand: "Pidilite",
    category: "tools",
    categories: ["tools"],
    price: 180,
    priceRange: "₹180 – ₹420",
    unit: "/ litre",
    rating: 5,
    reviews: 112,
    image: "https://m.media-amazon.com/images/I/71Z9mZxO7LL._AC_UF1000,1000_QL80_.jpg",
    tag: "Bestseller",
    color: "from-amber-500/20 to-yellow-500/10",
  },
  {
    id: "paint-brush-set",
    name: "Premium Paint Brush Set",
    brand: "Local Tools",
    category: "tools",
    categories: ["tools"],
    price: 120,
    priceRange: "₹120 – ₹350",
    unit: "/ set",
    rating: 4,
    reviews: 67,
    image: "https://m.media-amazon.com/images/I/71k5k0x6YvL._AC_UF1000,1000_QL80_.jpg",
    color: "from-slate-400/20 to-zinc-500/10",
  },
  {
    id: "fevicol-marine",
    name: "Fevicol Marine Waterproof",
    brand: "Pidilite",
    category: "tools",
    categories: ["tools"],
    price: 210,
    priceRange: "₹210 – ₹480",
    unit: "/ litre",
    rating: 5,
    reviews: 58,
    image: "https://m.media-amazon.com/images/I/71r1b2pL7ZL._AC_UF1000,1000_QL80_.jpg",
    tag: "Waterproof",
    color: "from-cyan-500/20 to-sky-500/10",
  },
  {
    id: "roller-frame",
    name: "Paint Roller with Frame",
    brand: "Asian Paints",
    category: "tools",
    categories: ["tools"],
    price: 150,
    priceRange: "₹150 – ₹380",
    unit: "/ piece",
    rating: 4,
    reviews: 39,
    image: "https://m.media-amazon.com/images/I/71qY0J4dKUL._AC_UF1000,1000_QL80_.jpg",
    color: "from-orange-500/20 to-red-500/10",
  },
];

export const brands: BrandPartner[] = [
  {
    name: "Birla Opus",
    logo: "https://assets.birlaopus.com/is/content/grasimindustries/birla-opus-logo-v1?ts=1728371624585&dpr=off",
    badge: "Authorized Dealer",
    note: "Premium interior and exterior finishes",
  },
  {
    name: "Indigo Paints",
    logo: "https://indigopaints.com/wp-content/uploads/2024/03/indigo-paints_logo-01.svg",
    badge: "Authorized Dealer",
    note: "Innovation-led decorative paints",
  },
  {
    name: "Dr. Fixit",
    logo: "https://www.drfixit.co.in/web/images/web-logo.png",
    badge: "Stocked Brand",
    note: "Waterproofing and leak-proof solutions",
  },
  {
    name: "Berger Paints",
    logo: "https://images.bergerpaints.com/2024-02/navsmlimg.png",
    badge: "Stocked Brand",
    note: "Reliable decorative paint systems",
  },
  {
    name: "Asian Paints",
    logo: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Asian_Paints_Logo.svg",
    badge: "Stocked Brand",
    note: "Trusted national paint partner",
  },
  {
    name: "Dulux Paints",
    logo: "https://images.akzonobel.com/akzonobel-common/DULUX_RGB_imp_05.png?impolicy=.auto",
    badge: "Stocked Brand",
    note: "Premium color and finish solutions",
  },
];

export const services = [
  { icon: "fas fa-palette", title: "Color Consultation", desc: "Expert guidance to choose the perfect colors for your interior or exterior space." },
  { icon: "fas fa-umbrella", title: "Waterproofing Solutions", desc: "Professional waterproofing for roofs, walls, basements, and foundations." },
  { icon: "fas fa-tools", title: "Contractor Support", desc: "Connect with vetted professional painters and contractors for hassle-free work." },
  { icon: "fas fa-truck-fast", title: "Free Home Delivery", desc: "Fast and safe delivery of all products directly to your doorstep in Balaghat." },
  { icon: "fas fa-vial", title: "Custom Color Mixing", desc: "Get any shade you want with our precision computerized color tinting machine." },
  { icon: "fas fa-headset", title: "After-Sales Support", desc: "Dedicated support for product application advice and warranty assistance." },
];

export const testimonials = [
  {
    initials: "RS",
    name: "Rajesh Sharma",
    role: "Homeowner, Balaghat",
    text: "Best paint shop in Balaghat! Genuine products and excellent color consultation. Highly recommended for anyone renovating their home!",
    avatarBg: "bg-gradient-to-br from-blue-500 to-indigo-600",
  },
  {
    initials: "PP",
    name: "Prakash Pendam",
    role: "Contractor, Balaghat",
    text: "Very nice and helpful shop. All items related to hardware are available here. All types of paint and damp proofing available. Thank you Goldy bhaiya ji!",
    avatarBg: "bg-gradient-to-br from-orange-500 to-rose-500",
  },
  {
    initials: "AP",
    name: "Ajay Patel",
    role: "Builder, Balaghat",
    text: "Amar Traders NX is my go-to store for all painting needs. Quality products at reasonable prices. Great service every time!",
    avatarBg: "bg-gradient-to-br from-emerald-500 to-teal-600",
  },
];

export const stats = [
  { icon: "fas fa-users", value: 1000, suffix: "+", label: "Happy Customers" },
  { icon: "fas fa-paint-roller", value: 6, suffix: "+", label: "Premium Brands" },
  { icon: "fas fa-check-circle", value: 100, suffix: "%", label: "Genuine Products" },
  { icon: "fas fa-award", value: 10, suffix: "+", label: "Years Experience" },
];

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#brands", label: "Brands" },
  { href: "#products", label: "Products" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export const colorPalette = [
  "#2563eb", "#f97316", "#10b981", "#ef4444", "#a855f7",
  "#f59e0b", "#06b6d4", "#ec4899", "#84cc16", "#6366f1",
];
