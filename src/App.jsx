
import { useState, useMemo, useEffect } from "react";
import "./App.css";

// የአሁኑን USD ወደ ETB ተመን እዚህ ቀይር
const ETB_RATE = 135;
const FREE_SHIPPING_USD = 120;
const TELEGRAM_USERNAME = "your_telegram_username"; // የራስህን Telegram username ያስገቡ (ያለ @)

const TRANSLATIONS = {
  en: {
    announcement: "Free shipping on orders over $120 · 30-day easy returns",
    searchPlaceholder: "Search products, categories...",
    cart: "Cart",
    heroPill: "Seasonal Collection 2026",
    heroTitle: "Curated essentials for everyday life.",
    heroDesc:
      "Discover reliable electronics, timeless apparel, and modern home goods—handpicked for quality and delivered straight to your door.",
    shopNow: "Shop Collection",
    contactBtn: "Contact Us",
    statRating: "Average Rating",
    statDispatch: "Fast Dispatch",
    statReturns: "Free Returns",
    statCheckout: "Secure Checkout",
    items: "items",
    sortFeatured: "Sort: Featured",
    sortLow: "Price: Low to High",
    sortHigh: "Price: High to Low",
    sortRating: "Top Rated",
    noProducts: "No products found",
    noProductsDesc: "Try clearing your search or selecting a different category.",
    resetFilters: "Reset Filters",
    add: "+ Add",
    moveToCart: "Move to Cart",
    quickView: "Quick View",
    addedToast: "added to cart!",
    yourCart: "Your Cart",
    yourWishlist: "Your Wishlist",
    freeShipUnlocked: "🎉 You unlocked free shipping!",
    freeShipMore: "more for free shipping",
    emptyCart: "Your cart is currently empty.",
    emptyWishlist: "No saved items yet. Click the heart icon on any product.",
    browseProducts: "Browse Products",
    subtotal: "Subtotal",
    shipping: "Shipping",
    free: "Free",
    total: "Total",
    paymentMethod: "Payment Method",
    checkout: "Confirm Order",
    sendOrderTelegram: "Order via Telegram",
    remove: "Remove",
    orderConfirmed: "Order Confirmed!",
    orderConfirmedDesc:
      "Thank you for shopping with MarketHub. Your order is being prepared.",
    continueShopping: "Continue Shopping",
    contactTitle: "Get in Touch",
    contactDesc: "Have a question about an order or product? Send us a message directly on Telegram.",
    nameLabel: "Full Name",
    namePlaceholder: "Enter your name",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+2519...",
    cityLabel: "City / Delivery Address",
    cityPlaceholder: "Kombolcha, Dessie, Addis Ababa...",
    deliveryTimeLabel: "Preferred Delivery Time",
    noteLabel: "Order Note (Optional)",
    notePlaceholder: "Landmark, building, or delivery instructions...",
    customerDetails: "Customer & Delivery Details",
    orderDetailsError: "Please enter Full Name, valid Phone (+251...), and Delivery Address.",
    emailLabel: "Email Address",
    emailPlaceholder: "Enter your email",
    msgLabel: "Message",
    msgPlaceholder: "How can we help you?",
    sendTelegram: "Send via Telegram",
    directTelegram: "Open Telegram Chat",
    formError: "Please fill in your name, a valid email, and a message.",
    formSent: "Opening Telegram with your message...",
    footerDesc: "Quality products, transparent pricing, and effortless online shopping.",
    rights: "All rights reserved.",
    categories: {
      All: "All",
      Electronics: "Electronics",
      Fashion: "Fashion",
      "Home & Kitchen": "Home & Kitchen",
    },
    wishlist: "Wishlist",
    close: "Close",
    stockLeft: "left in stock",
    variantLabel: "Option",
    reviewsTitle: "Customer Reviews",
    addReviewPlaceholder: "Write a short review...",
    postReview: "Post Review",
    deliveryTimes: {
      anytime: "Anytime today",
      morning: "Morning (8 AM – 12 PM)",
      afternoon: "Afternoon (12 PM – 5 PM)",
      evening: "Evening (5 PM – 8 PM)",
    },
    payments: {
      telebirr: "Telebirr",
      cbe: "CBE Birr",
      chapa: "Chapa",
      cod: "Cash on Delivery",
    },
  },
  am: {
    announcement: "ከ $120 በላይ ለሆኑ ትዕዛዞች ነፃ ማድረሻ · በ30 ቀናት ውስጥ የመመለስ ዋስትና",
    searchPlaceholder: "ምርቶችን፣ ምድቦችን ይፈልጉ...",
    cart: "ጋሪ",
    heroPill: "የ2026 አዲስ ስብስብ",
    heroTitle: "ለዕለት ተዕለት ሕይወት ምርጥ እቃዎች።",
    heroDesc:
      "አስተማማኝ ኤሌክትሮኒክስ፣ ዘመናዊ አልባሳት እና የቤት እቃዎችን በጥራት እና በተመጣጣኝ ዋጋ እቤትዎ ድረስ እናደርሳለን።",
    shopNow: "አሁን ይግዙ",
    contactBtn: "ያግኙን",
    statRating: "አማካይ ደረጃ",
    statDispatch: "ፈጣን ማድረሻ",
    statReturns: "ነፃ መመለስ",
    statCheckout: "ደህንነቱ የተጠበቀ ክፍያ",
    items: "እቃዎች",
    sortFeatured: "አደራደር፡ ተመራጭ",
    sortLow: "ዋጋ፡ ከዝቅተኛ ወደ ከፍተኛ",
    sortHigh: "ዋጋ፡ ከከፍተኛ ወደ ዝቅተኛ",
    sortRating: "ከፍተኛ ደረጃ",
    noProducts: "ምንም ምርት አልተገኘም",
    noProductsDesc: "እባክዎ ፍለጋዎን ያጽዱ ወይም ሌላ ምድብ ይምረጡ።",
    resetFilters: "ማጣሪያዎችን ዳግም አስጀምር",
    add: "+ ጨምር",
    moveToCart: "ወደ ጋሪ አዛውር",
    quickView: "በፍጥነት እይ",
    addedToast: "ወደ ጋሪ ታክሏል!",
    yourCart: "የእርስዎ ጋሪ",
    yourWishlist: "የተመረጡ እቃዎች",
    freeShipUnlocked: "🎉 ነፃ ማድረሻ አግኝተዋል!",
    freeShipMore: "ተጨማሪ ለነፃ ማድረሻ",
    emptyCart: "ጋሪዎ በአሁኑ ጊዜ ባዶ ነው።",
    emptyWishlist: "እስካሁን የተመረጠ እቃ የለም። በምርቱ ላይ ያለውን ❤️ ይጫኑ።",
    browseProducts: "ምርቶችን ይመልከቱ",
    subtotal: "ንዑስ ድምር",
    shipping: "ማድረሻ",
    free: "ነፃ",
    total: "ጠቅላላ",
    paymentMethod: "የክፍያ ዘዴ",
    checkout: "ትዕዛዝ አረጋግጥ",
    sendOrderTelegram: "በቴሌግራም እዘዝ",
    remove: "አስወግድ",
    orderConfirmed: "ትዕዛዝዎ ተረጋግጧል!",
    orderConfirmedDesc: "ከ MarketHub ስለገዙ እናመሰግናለን። ትዕዛዝዎ በመዘጋጀት ላይ ነው።",
    continueShopping: "ግብይት ይቀጥሉ",
    contactTitle: "ያግኙን",
    contactDesc: "ስለ ትዕዛዝ ወይም ምርት ጥያቄ አለዎት? መልዕክትዎን በቀጥታ በቴሌግራም ይላኩልን።",
    nameLabel: "ሙሉ ስም",
    namePlaceholder: "ሙሉ ስምዎን ያስገቡ",
    phoneLabel: "ስልክ ቁጥር",
    phonePlaceholder: "+2519...",
    cityLabel: "ከተማ / የመላኪያ አድራሻ",
    cityPlaceholder: "ኮምቦልቻ፣ ደሴ፣ አዲስ አበባ...",
    deliveryTimeLabel: "ተመራጭ የማድረሻ ሰዓት",
    noteLabel: "የትዕዛዝ ማስታወሻ (አማራጭ)",
    notePlaceholder: "የተለየ ምልክት ወይም የማድረሻ መመሪያ...",
    customerDetails: "የደንበኛ እና የማድረሻ መረጃ",
    orderDetailsError: "እባክዎ ሙሉ ስም፣ ትክክለኛ ስልክ (+251...) እና የመላኪያ አድራሻ ያስገቡ።",
    emailLabel: "ኢሜይል",
    emailPlaceholder: "ኢሜይልዎን ያስገቡ",
    msgLabel: "መልዕክት",
    msgPlaceholder: "ምን እንርዳዎት?",
    sendTelegram: "በቴሌግራም ይላኩ",
    directTelegram: "ቴሌግራም ቻት ክፈት",
    formError: "እባክዎ ስም፣ ትክክለኛ ኢሜይል እና መልዕክትዎን ያስገቡ።",
    formSent: "መልዕክትዎን በቴሌግራም በመክፈት ላይ...",
    footerDesc: "ጥራት ያላቸው ምርቶች፣ ግልጽ ዋጋ እና ቀላል የመስመር ላይ ግብይት።",
    rights: "መብቱ በህግ የተጠበቀ ነው።",
    categories: {
      All: "ሁሉም",
      Electronics: "ኤሌክትሮኒክስ",
      Fashion: "ፋሽን",
      "Home & Kitchen": "ቤት እና ማዕድ ቤት",
    },
    wishlist: "የተመረጡ",
    close: "ዝጋ",
    stockLeft: "በክምችት ቀርቷል",
    variantLabel: "ምርጫ",
    reviewsTitle: "የደንበኞች አስተያየት",
    addReviewPlaceholder: "አጭር አስተያየት ይጻፉ...",
    postReview: "አስተያየት ልክ",
    deliveryTimes: {
      anytime: "ዛሬ በማንኛውም ሰዓት",
      morning: "ጠዋት (2:00 – 6:00)",
      afternoon: "ከሰዓት (6:00 – 11:00)",
      evening: "ምሽት (11:00 – 2:00)",
    },
    payments: {
      telebirr: "Telebirr (ቴሌብር)",
      cbe: "CBE Birr",
      chapa: "Chapa",
      cod: "ሲደርስ ክፍያ (COD)",
    },
  },
};

const PRODUCTS = [
  {
    id: 1,
    name: "Minimalist Wireless Headphones",
    category: "Electronics",
    price: 89.99,
    oldPrice: 129.99,
    rating: 4.8,
    reviewsCount: 214,
    stock: 6,
    badge: "Sale",
    icon: "🎧",
    variants: ["Matte Black", "Silver", "Midnight Blue"],
    desc: "Active noise cancellation, 40-hour battery life, plush memory foam earcups.",
    sampleReviews: ["Great sound and battery lasts days!", "Very comfortable for long calls."],
  },
  {
    id: 2,
    name: "Smart Fitness Watch Pro",
    category: "Electronics",
    price: 119.5,
    oldPrice: null,
    rating: 4.6,
    reviewsCount: 189,
    stock: 4,
    badge: "New",
    icon: "⌚",
    variants: ["42mm Black", "46mm Titanium"],
    desc: "Heart-rate monitoring, GPS tracking, AMOLED display, waterproof design.",
    sampleReviews: ["Bright screen even outdoors.", "Accurate step and sleep tracking."],
  },
  {
    id: 3,
    name: "Everyday Canvas Backpack",
    category: "Fashion",
    price: 54.0,
    oldPrice: 68.0,
    rating: 4.7,
    reviewsCount: 95,
    stock: 3,
    badge: "Popular",
    icon: "🎒",
    variants: ["Olive Green", "Charcoal", "Sand"],
    desc: "Water-resistant waxed canvas with padded 16-inch laptop compartment.",
    sampleReviews: ["Fits my laptop and charger easily.", "Strong stitching and zippers."],
  },
  {
    id: 4,
    name: "Organic Coffee Bean Blend",
    category: "Home & Kitchen",
    price: 18.99,
    oldPrice: null,
    rating: 4.9,
    reviewsCount: 342,
    stock: 15,
    badge: "Best Seller",
    icon: "☕",
    variants: ["500g Whole Bean", "500g Ground"],
    desc: "Medium-dark single-origin roast with notes of cocoa and toasted almond.",
    sampleReviews: ["Rich aroma every morning.", "Fresh roast and smooth finish."],
  },
  {
    id: 5,
    name: "Mechanical Keyboard 75%",
    category: "Electronics",
    price: 74.99,
    oldPrice: 99.99,
    rating: 4.8,
    reviewsCount: 156,
    stock: 5,
    badge: "Sale",
    icon: "⌨️",
    variants: ["Tactile Brown", "Linear Red"],
    desc: "Hot-swappable tactile switches, warm white backlight, aluminum frame.",
    sampleReviews: ["Solid build and nice key feel.", "Compact layout saves desk space."],
  },
  {
    id: 6,
    name: "Ceramic Pour-Over Set",
    category: "Home & Kitchen",
    price: 39.0,
    oldPrice: null,
    rating: 4.7,
    reviewsCount: 67,
    stock: 8,
    badge: null,
    icon: "🫖",
    variants: ["Cream White", "Slate Grey"],
    desc: "Handcrafted matte stoneware dripper and carafe for crisp morning brews.",
    sampleReviews: ["Looks great on the counter.", "Pours cleanly without drips."],
  },
  {
    id: 7,
    name: "Classic Running Sneakers",
    category: "Fashion",
    price: 69.99,
    oldPrice: 89.99,
    rating: 4.5,
    reviewsCount: 128,
    stock: 3,
    badge: "Sale",
    icon: "👟",
    variants: ["Size 41", "Size 42", "Size 43", "Size 44"],
    desc: "Breathable knit upper with responsive foam cushioning for daily miles.",
    sampleReviews: ["Light on the feet for jogging.", "True to size."],
  },
  {
    id: 8,
    name: "Portable Bluetooth Speaker",
    category: "Electronics",
    price: 45.0,
    oldPrice: null,
    rating: 4.6,
    reviewsCount: 203,
    stock: 9,
    badge: null,
    icon: "🔊",
    variants: ["Graphite", "Ocean Blue"],
    desc: "360-degree crisp stereo sound, IPX7 waterproof, 16-hour playtime.",
    sampleReviews: ["Loud and clear for its size.", "Waterproof feature is super handy."],
  },
  {
    id: 9,
    name: "Polarized Aviator Sunglasses",
    category: "Fashion",
    price: 32.0,
    oldPrice: 45.0,
    rating: 4.7,
    reviewsCount: 112,
    stock: 7,
    badge: "New",
    icon: "🕶️",
    variants: ["Gold / Green Lens", "Gunmetal / Smoke"],
    desc: "UV400 protection, lightweight stainless steel frame, scratch-resistant lens.",
    sampleReviews: ["Cuts glare while driving.", "Lightweight and stylish."],
  },
  {
    id: 10,
    name: "Stainless Steel Electric Kettle",
    category: "Home & Kitchen",
    price: 49.99,
    oldPrice: null,
    rating: 4.8,
    reviewsCount: 178,
    stock: 5,
    badge: "Popular",
    icon: "⚡",
    variants: ["1.7L Silver", "1.7L Matte Black"],
    desc: "1.7L fast-boil kettle with auto shut-off and boil-dry safety protection.",
    sampleReviews: ["Boils water very quickly.", "Easy to clean and sturdy."],
  },
  {
    id: 11,
    name: "Wireless Gaming Mouse",
    category: "Electronics",
    price: 59.0,
    oldPrice: 79.0,
    rating: 4.9,
    reviewsCount: 260,
    stock: 4,
    badge: "Best Seller",
    icon: "🖱️",
    variants: ["Black", "White"],
    desc: "Ultra-lightweight ergonomic shell, 16K DPI sensor, 60-hour battery life.",
    sampleReviews: ["Super responsive and fast.", "Battery lasts a long time."],
  },
  {
    id: 12,
    name: "Minimalist Desk Lamp",
    category: "Home & Kitchen",
    price: 29.5,
    oldPrice: null,
    rating: 4.6,
    reviewsCount: 84,
    stock: 11,
    badge: null,
    icon: "💡",
    variants: ["Warm White", "Cool Daylight"],
    desc: "Adjustable LED arm with 3 color temperatures and touch dimmer control.",
    sampleReviews: ["Great lighting for reading and coding.", "Touch dimmer works smoothly."],
  },
];

const CATEGORIES = ["All", "Electronics", "Fashion", "Home & Kitchen"];

const getDiscountPercent = (price, oldPrice) => {
  if (!oldPrice || oldPrice <= price) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
};

 function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("mh-theme") === "dark");
  const [lang, setLang] = useState("en");
  const [currency, setCurrency] = useState("USD");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("mh-cart") || "[]");
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("mh-wishlist") || "[]");
    } catch {
      return [];
    }
  });

  const [selectedVariants, setSelectedVariants] = useState(() => {
    const initial = {};
    PRODUCTS.forEach((p) => {
      initial[p.id] = p.variants[0];
    });
    return initial;
  });

  const [customReviews, setCustomReviews] = useState({});
  const [reviewInput, setReviewInput] = useState("");

  const [customer, setCustomer] = useState({
    fullName: "",
    phone: "+2519",
    address: "",
    deliveryTime: "anytime",
    note: "",
  });
  const [orderError, setOrderError] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("telebirr");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);
  const [quickProduct, setQuickProduct] = useState(null);
  const [toast, setToast] = useState("");

  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [contactStatus, setContactStatus] = useState({ type: "", text: "" });

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    localStorage.setItem("mh-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("mh-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("mh-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const formatPrice = (usd) => {
    if (currency === "ETB") {
      return `${(usd * ETB_RATE).toLocaleString("en-US", { maximumFractionDigits: 0 })} Br`;
    }
    return `$${usd.toFixed(2)}`;
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "rating") return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, category, sortBy]);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const addToCart = (product) => {
    const variant = selectedVariants[product.id] || product.variants[0];
    setCheckedOut(false);
    setOrderError("");
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.variant === variant
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.variant === variant
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { ...product, variant, qty: 1 }];
    });
    showToast(`${product.name} (${variant}) ${t.addedToast}`);
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const updateQty = (id, variant, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.variant === variant
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id, variant) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === id && item.variant === variant))
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_USD ? 0 : 9.99;
  const total = subtotal + shipping;
  const freeShipProgress = Math.min(100, (subtotal / FREE_SHIPPING_USD) * 100);

  const validateCustomer = () => {
    const cleanPhone = customer.phone.replace(/\s+/g, "");
    const validPhone = /^(\+251|0)[79]\d{8}$/.test(cleanPhone);
    if (!customer.fullName.trim() || !validPhone || !customer.address.trim()) {
      setOrderError(t.orderDetailsError);
      return false;
    }
    setOrderError("");
    return true;
  };

  const handleOrderViaTelegram = () => {
    if (!validateCustomer()) return;

    const lines = cart.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} [${item.variant}] x${item.qty} = ${formatPrice(
          item.price * item.qty
        )}`
    );

    const message = [
      "🛒 MarketHub New Order",
      "--------------------",
      `Customer: ${customer.fullName.trim()}`,
      `Phone: ${customer.phone.trim()}`,
      `Address: ${customer.address.trim()}`,
      `Delivery Time: ${t.deliveryTimes[customer.deliveryTime]}`,
      customer.note.trim() ? `Note: ${customer.note.trim()}` : null,
      "--------------------",
      ...lines,
      "--------------------",
      `Subtotal: ${formatPrice(subtotal)}`,
      `Shipping: ${shipping === 0 ? "Free" : formatPrice(shipping)}`,
      `Total: ${formatPrice(total)}`,
      `Payment: ${t.payments[paymentMethod]}`,
    ]
      .filter(Boolean)
      .join("\n");

    const telegramUrl = `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(
      message
    )}`;
    window.open(telegramUrl, "_blank", "noopener,noreferrer");
  };

  const handleCheckout = () => {
    if (!validateCustomer()) return;
    setCheckedOut(true);
    setCart([]);
  };

  const handleAddReview = (e, productId) => {
    e.preventDefault();
    if (!reviewInput.trim()) return;
    setCustomReviews((prev) => ({
      ...prev,
      [productId]: [...(prev[productId] || []), reviewInput.trim()],
    }));
    setReviewInput("");
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = contact;
    if (!name.trim() || !/\S+@\S+\.\S+/.test(email) || !message.trim()) {
      setContactStatus({ type: "error", text: t.formError });
      return;
    }

    const formattedMessage = encodeURIComponent(
      `MarketHub Contact\nName: ${name}\nEmail: ${email}\nMessage: ${message}`
    );
    const telegramUrl = `https://t.me/${TELEGRAM_USERNAME}?text=${formattedMessage}`;

    setContactStatus({ type: "success", text: t.formSent });
    window.open(telegramUrl, "_blank", "noopener,noreferrer");
    setContact({ name: "", email: "", message: "" });
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      {toast && <div className="toast">{toast}</div>}

      <div className="announcement">{t.announcement}</div>

      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">M</span>
            <span>MarketHub</span>
          </a>

          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className="clear-search" onClick={() => setSearch("")} aria-label="Clear search">
                ×
              </button>
            )}
          </div>

          <div className="nav-controls">
            <button
              className="icon-btn"
              onClick={() => setCurrency((c) => (c === "USD" ? "ETB" : "USD"))}
              title={`Rate: 1 USD = ${ETB_RATE} ETB`}
            >
              {currency === "USD" ? "$ USD" : "Br ETB"}
            </button>

            <button
              className="icon-btn"
              onClick={() => setLang((l) => (l === "en" ? "am" : "en"))}
              title="Switch Language"
            >
              {lang === "en" ? "አማ" : "EN"}
            </button>

            <button
              className="icon-btn"
              onClick={() => setDarkMode((d) => !d)}
              title="Toggle Dark Mode"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>

            <button
              className="icon-btn"
              onClick={() => setIsWishlistOpen(true)}
              title={t.wishlist}
            >
              ❤️ {wishlist.length}
            </button>

            <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
              <span>🛒 {t.cart}</span>
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </button>
          </div>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="hero-pill">{t.heroPill}</span>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroDesc}</p>
            <div className="hero-actions">
              <a href="#catalog" className="btn btn-primary">
                {t.shopNow}
              </a>
              <a href="#contact" className="btn btn-outline">
                {t.contactBtn}
              </a>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <strong>4.8★</strong>
              <span>{t.statRating}</span>
            </div>
            <div className="stat-card">
              <strong>24h</strong>
              <span>{t.statDispatch}</span>
            </div>
            <div className="stat-card">
              <strong>30 Days</strong>
              <span>{t.statReturns}</span>
            </div>
            <div className="stat-card">
              <strong>100%</strong>
              <span>{t.statCheckout}</span>
            </div>
          </div>
        </div>
      </section>

      <main className="container main-section" id="catalog">
        <div className="toolbar">
          <div className="category-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`pill ${category === cat ? "active" : ""}`}
                onClick={() => setCategory(cat)}
              >
                {t.categories[cat]}
              </button>
            ))}
          </div>

          <div className="sort-wrap">
            <span className="result-count">
              {filteredProducts.length} {t.items}
            </span>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="featured">{t.sortFeatured}</option>
              <option value="price-asc">{t.sortLow}</option>
              <option value="price-desc">{t.sortHigh}</option>
              <option value="rating">{t.sortRating}</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <h3>{t.noProducts}</h3>
            <p>{t.noProductsDesc}</p>
            <button
              className="btn btn-primary"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => {
              const isWished = wishlist.includes(product.id);
              const discount = getDiscountPercent(product.price, product.oldPrice);
              const activeVariant = selectedVariants[product.id] || product.variants[0];

              return (
                <article key={product.id} className="product-card">
                  <div className="product-visual">
                    <div className="top-badges">
                      {product.badge && (
                        <span
                          className={`badge badge-${product.badge
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {product.badge}
                        </span>
                      )}
                      {discount && <span className="badge badge-discount">-{discount}%</span>}
                    </div>

                    <button
                      className={`wish-btn ${isWished ? "active" : ""}`}
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Toggle wishlist"
                    >
                      {isWished ? "❤️" : "🤍"}
                    </button>

                    <span
                      className="product-icon"
                      onClick={() => setQuickProduct(product)}
                      title={t.quickView}
                    >
                      {product.icon}
                    </span>

                    <button
                      className="quick-view-btn"
                      onClick={() => setQuickProduct(product)}
                    >
                      {t.quickView}
                    </button>
                  </div>

                  <div className="product-body">
                    <div className="product-meta">
                      <span className="product-category">
                        {t.categories[product.category]}
                      </span>
                      <span className="product-rating">
                        ★ {product.rating} <small>({product.reviewsCount})</small>
                      </span>
                    </div>

                    <h3 className="product-title">{product.name}</h3>
                    <p className="product-desc">{product.desc}</p>

                    {/* Variants Selector */}
                    <div className="variant-row">
                      {product.variants.map((v) => (
                        <button
                          key={v}
                          type="button"
                          className={`variant-chip ${activeVariant === v ? "active" : ""}`}
                          onClick={() =>
                            setSelectedVariants((prev) => ({ ...prev, [product.id]: v }))
                          }
                        >
                          {v}
                        </button>
                      ))}
                    </div>

                    <p className="stock-label">
                      {product.stock} {t.stockLeft}
                    </p>

                    <div className="product-footer">
                      <div className="price-group">
                        <span className="price">{formatPrice(product.price)}</span>
                        {product.oldPrice && (
                          <span className="old-price">{formatPrice(product.oldPrice)}</span>
                        )}
                      </div>
                      <button className="add-btn" onClick={() => addToCart(product)}>
                        {t.add}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <section className="contact-section" id="contact">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>{t.contactTitle}</h2>
            <p>{t.contactDesc}</p>
            <a
              href={`https://t.me/${TELEGRAM_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn telegram-direct-btn"
            >
              ✈️ {t.directTelegram} (@{TELEGRAM_USERNAME})
            </a>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit} noValidate>
            <div className="field">
              <label htmlFor="c-name">{t.nameLabel}</label>
              <input
                id="c-name"
                type="text"
                placeholder={t.namePlaceholder}
                value={contact.name}
                onChange={(e) => setContact({ ...contact, name: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="c-email">{t.emailLabel}</label>
              <input
                id="c-email"
                type="email"
                placeholder={t.emailPlaceholder}
                value={contact.email}
                onChange={(e) => setContact({ ...contact, email: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="c-msg">{t.msgLabel}</label>
              <textarea
                id="c-msg"
                rows="4"
                placeholder={t.msgPlaceholder}
                value={contact.message}
                onChange={(e) => setContact({ ...contact, message: e.target.value })}
              />
            </div>

            {contactStatus.text && (
              <p className={`form-status ${contactStatus.type}`}>{contactStatus.text}</p>
            )}

            <button type="submit" className="btn btn-telegram btn-full">
              ✈️ {t.sendTelegram}
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>MarketHub</strong>
            <p>{t.footerDesc}</p>
          </div>
          <p className="copyright">
            © {new Date().getFullYear()} MarketHub. {t.rights}
          </p>
        </div>
      </footer>

      {/* Quick View Modal with Reviews */}
      {quickProduct && (
        <div className="modal-overlay" onClick={() => setQuickProduct(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn modal-close"
              onClick={() => setQuickProduct(null)}
              aria-label={t.close}
            >
              ×
            </button>
            <div className="modal-visual">{quickProduct.icon}</div>
            <div className="modal-body">
              <span className="product-category">
                {t.categories[quickProduct.category]}
              </span>
              <h2>{quickProduct.name}</h2>
              <p className="product-rating">
                ★ {quickProduct.rating} <small>({quickProduct.reviewsCount} reviews)</small> ·{" "}
                <span className="stock-inline">
                  {quickProduct.stock} {t.stockLeft}
                </span>
              </p>
              <p className="modal-desc">{quickProduct.desc}</p>

              <div className="variant-row">
                {quickProduct.variants.map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`variant-chip ${
                      selectedVariants[quickProduct.id] === v ? "active" : ""
                    }`}
                    onClick={() =>
                      setSelectedVariants((prev) => ({ ...prev, [quickProduct.id]: v }))
                    }
                  >
                    {v}
                  </button>
                ))}
              </div>

              <div className="price-group">
                <span className="price">{formatPrice(quickProduct.price)}</span>
                {quickProduct.oldPrice && (
                  <span className="old-price">{formatPrice(quickProduct.oldPrice)}</span>
                )}
              </div>

              <button
                className="btn btn-primary btn-full"
                onClick={() => {
                  addToCart(quickProduct);
                  setQuickProduct(null);
                }}
              >
                {t.add} · {formatPrice(quickProduct.price)}
              </button>

              {/* Reviews List */}
              <div className="reviews-box">
                <h4>{t.reviewsTitle}</h4>
                <ul className="reviews-list">
                  {[
                    ...quickProduct.sampleReviews,
                    ...(customReviews[quickProduct.id] || []),
                  ].map((rev, i) => (
                    <li key={i}>“{rev}”</li>
                  ))}
                </ul>
                <form
                  className="review-form"
                  onSubmit={(e) => handleAddReview(e, quickProduct.id)}
                >
                  <input
                    type="text"
                    placeholder={t.addReviewPlaceholder}
                    value={reviewInput}
                    onChange={(e) => setReviewInput(e.target.value)}
                  />
                  <button type="submit" className="mini-btn">
                    {t.postReview}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Wishlist Drawer */}
      {isWishlistOpen && (
        <div className="drawer-overlay" onClick={() => setIsWishlistOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h2>
                {t.yourWishlist} ({wishlist.length})
              </h2>
              <button
                className="close-btn"
                onClick={() => setIsWishlistOpen(false)}
                aria-label={t.close}
              >
                ×
              </button>
            </div>

            <div className="drawer-body">
              {wishlistProducts.length === 0 ? (
                <div className="cart-empty">
                  <p>{t.emptyWishlist}</p>
                  <button
                    className="btn btn-outline-dark"
                    onClick={() => setIsWishlistOpen(false)}
                  >
                    {t.browseProducts}
                  </button>
                </div>
              ) : (
                wishlistProducts.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-icon">{item.icon}</div>
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <span className="cart-item-price">{formatPrice(item.price)}</span>
                      <div className="qty-controls">
                        <button
                          className="btn-move"
                          onClick={() => {
                            addToCart(item);
                            toggleWishlist(item.id);
                          }}
                        >
                          {t.moveToCart}
                        </button>
                        <button
                          className="remove-link"
                          onClick={() => toggleWishlist(item.id)}
                        >
                          {t.remove}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Cart Drawer with Customer Checkout Form */}
      {isCartOpen && (
        <div className="drawer-overlay" onClick={() => setIsCartOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h2>
                {t.yourCart} ({totalItems})
              </h2>
              <button
                className="close-btn"
                onClick={() => setIsCartOpen(false)}
                aria-label={t.close}
              >
                ×
              </button>
            </div>

            {!checkedOut && cart.length > 0 && (
              <div className="shipping-bar-wrap">
                {subtotal >= FREE_SHIPPING_USD ? (
                  <p className="shipping-text success">{t.freeShipUnlocked}</p>
                ) : (
                  <p className="shipping-text">
                    <strong>{formatPrice(FREE_SHIPPING_USD - subtotal)}</strong>{" "}
                    {t.freeShipMore}
                  </p>
                )}
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${freeShipProgress}%` }} />
                </div>
              </div>
            )}

            <div className="drawer-body">
              {checkedOut ? (
                <div className="checkout-success">
                  <div className="check-circle">✓</div>
                  <h3>{t.orderConfirmed}</h3>
                  <p>{t.orderConfirmedDesc}</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setCheckedOut(false);
                      setIsCartOpen(false);
                    }}
                  >
                    {t.continueShopping}
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="cart-empty">
                  <p>{t.emptyCart}</p>
                  <button className="btn btn-outline-dark" onClick={() => setIsCartOpen(false)}>
                    {t.browseProducts}
                  </button>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div key={`${item.id}-${item.variant}`} className="cart-item">
                      <div className="cart-item-icon">{item.icon}</div>
                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <small className="cart-variant">{item.variant}</small>
                        <div className="cart-item-price">
                          {formatPrice(item.price * item.qty)}
                        </div>
                        <div className="qty-controls">
                          <button onClick={() => updateQty(item.id, item.variant, -1)}>
                            −
                          </button>
                          <span>{item.qty}</span>
                          <button onClick={() => updateQty(item.id, item.variant, 1)}>
                            +
                          </button>
                          <button
                            className="remove-link"
                            onClick={() => removeItem(item.id, item.variant)}
                          >
                            {t.remove}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Customer & Delivery Details */}
                  <div className="checkout-form-box">
                    <h4>{t.customerDetails}</h4>

                    <div className="mini-field">
                      <label>{t.nameLabel} *</label>
                      <input
                        type="text"
                        placeholder={t.namePlaceholder}
                        value={customer.fullName}
                        onChange={(e) =>
                          setCustomer({ ...customer, fullName: e.target.value })
                        }
                      />
                    </div>

                    <div className="mini-field">
                      <label>{t.phoneLabel} *</label>
                      <input
                        type="tel"
                        placeholder={t.phonePlaceholder}
                        value={customer.phone}
                        onChange={(e) =>
                          setCustomer({ ...customer, phone: e.target.value })
                        }
                      />
                    </div>

                    <div className="mini-field">
                      <label>{t.cityLabel} *</label>
                      <input
                        type="text"
                        placeholder={t.cityPlaceholder}
                        value={customer.address}
                        onChange={(e) =>
                          setCustomer({ ...customer, address: e.target.value })
                        }
                      />
                    </div>

                    <div className="mini-field">
                      <label>{t.deliveryTimeLabel}</label>
                      <select
                        value={customer.deliveryTime}
                        onChange={(e) =>
                          setCustomer({ ...customer, deliveryTime: e.target.value })
                        }
                      >
                        {Object.entries(t.deliveryTimes).map(([k, label]) => (
                          <option key={k} value={k}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mini-field">
                      <label>{t.noteLabel}</label>
                      <input
                        type="text"
                        placeholder={t.notePlaceholder}
                        value={customer.note}
                        onChange={(e) =>
                          setCustomer({ ...customer, note: e.target.value })
                        }
                      />
                    </div>

                    {orderError && <p className="order-error">{orderError}</p>}
                  </div>
                </>
              )}
            </div>

            {cart.length > 0 && !checkedOut && (
              <div className="drawer-footer">
                <div className="payment-methods">
                  <label className="payment-label">{t.paymentMethod}</label>
                  <div className="payment-grid">
                    {Object.entries(t.payments).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        className={`payment-option ${
                          paymentMethod === key ? "active" : ""
                        }`}
                        onClick={() => setPaymentMethod(key)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="summary-row">
                  <span>{t.subtotal}</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="summary-row">
                  <span>{t.shipping}</span>
                  <span>{shipping === 0 ? t.free : formatPrice(shipping)}</span>
                </div>
                <div className="summary-row total">
                  <span>{t.total}</span>
                  <span>{formatPrice(total)}</span>
                </div>

                <div className="checkout-actions">
                  <button
                    className="btn btn-telegram btn-full"
                    onClick={handleOrderViaTelegram}
                  >
                    ✈️ {t.sendOrderTelegram}
                  </button>
                  <button className="btn btn-primary btn-full" onClick={handleCheckout}>
                    {t.checkout} · {formatPrice(total)}
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
export default App;
  
  