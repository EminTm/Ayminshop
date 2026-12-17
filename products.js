// ======= تنظیمات اصلی فروشگاه =======
const SHOP_SETTINGS = {
  whatsappNumber: "989115238561",
  shippingFee: 85000,               // هزینه ارسال پستی (تومان)
  freeShippingThreshold: 2000000,   // سقف ارسال رایگان (تومان)
  coupons: {
    "AYMIN10": 10                   // کد تخفیف ۱۰ درصدی (قابل تغییر یا حذف)
  }
};

// ======= لیست محصولات فروشگاه (مردانه و بچگانه) =======
const PRODUCTS = [
  // ---------- محصول واقعی آپلود شده (با گالری ۵ عکسی) ----------
  {
    id: 27,
    gender: "مردانه",
    brand: "Kanirush",
    name: "پولوشرت یقه‌دار مردانه کانی راش",
    category: "تیشرت و تریکو",
    subCategory: "پولوشرت",
    fit: "اسلیم فیت (Slim Fit)",
    price: 890000,
    oldPrice: null,
    tag: "جدید",
    isSale: false,
    desc: "پولوشرت یقه‌دار اورجینال کانی راش با دوخت تمیز و پارچه لطیف",
    colors: [
      { name: "قرمز", hex: "#dc2626", image: "images/kanirush/yaghe-red.jpg" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    image: "images/kanirush/yaghe-red.jpg",
    gallery: [
      "images/kanirush/yaghe-red.jpg",
      "images/kanirush/yaghe/yaghe.jpg",
      "images/kanirush/yaghe/yaghe-1.jpg",
      "images/kanirush/yaghe/yaghe-2.jpg",
      "images/kanirush/yaghe/yaghe-3.jpg"
    ]
  },

  // ---------- پیراهن مردانه ----------
  {
    id: 1,
    gender: "مردانه",
    brand: "Kanirush",
    name: "پیراهن آکسفورد آستین بلند کانی راش",
    category: "پیراهن",
    subCategory: "آستین بلند",
    fit: "اسلیم فیت (Slim Fit)",
    price: 980000,
    oldPrice: 1150000,
    tag: "پرفروش",
    isSale: true,
    desc: "پیراهن اورجینال کانی راش با پارچه نخ‌پنبه تنفس‌پذیر و دوخت صنعتی تمیز",
    colors: [
      { name: "سفید", hex: "#f8fafc" },
      { name: "سرمه‌ای", hex: "#172554" },
      { name: "آبی آسمانی", hex: "#93c5fd" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    image: "images/kanirush/shirt/boland-1.jpg",
    gallery: ["images/kanirush/shirt/boland-1.jpg", "images/kanirush/shirt/boland-1-2.jpg"]
  },
  {
    id: 2,
    gender: "مردانه",
    brand: "Eight",
    name: "پیراهن آستین کوتاه اسپرت Eight",
    category: "پیراهن",
    subCategory: "آستین کوتاه",
    fit: "رگولار فیت (Regular Fit)",
    price: 860000,
    oldPrice: null,
    tag: "جدید",
    isSale: false,
    desc: "پیراهن آستین کوتاه خنک مناسب فصل گرم و استایل روزمره",
    colors: [
      { name: "سرمه‌ای", hex: "#1e3a8a" },
      { name: "کرم", hex: "#e7e5e4" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    image: "images/eight/shirt/kootah-1.jpg"
  },
  {
    id: 3,
    gender: "مردانه",
    brand: "Equal",
    name: "پیراهن کژوال روزمره اکوال",
    category: "پیراهن",
    subCategory: "کژوال و اسپرت",
    fit: "رگولار فیت (Regular Fit)",
    price: 940000,
    oldPrice: null,
    tag: "",
    isSale: false,
    desc: "پیراهن مردانه Equal مناسب ست کردن با شلوار جین و کتان",
    colors: [
      { name: "طوسی", hex: "#71717a" },
      { name: "مشکی", hex: "#111111" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    image: "images/equal/shirt/casual-1.jpg"
  },

  // ---------- تیشرت و تریکو مردانه ----------
  {
    id: 4,
    gender: "مردانه",
    brand: "Kanirush",
    name: "تیشرت یقه گرد نخ‌پنبه کانی راش",
    category: "تیشرت و تریکو",
    subCategory: "یقه گرد",
    fit: "رگولار فیت (Regular Fit)",
    price: 590000,
    oldPrice: null,
    tag: "جدید",
    isSale: false,
    desc: "تیشرت یقه گرد لطیف و بدون آبرفت برند Kanirush",
    colors: [
      { name: "مشکی", hex: "#111111" },
      { name: "سفید", hex: "#ffffff" },
      { name: "سبز یشمی", hex: "#14532d" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    image: "images/kanirush/tshirt/gerd-1.jpg"
  },
  {
    id: 5,
    gender: "مردانه",
    brand: "Kanirush",
    name: "تیشرت یقه هفت اسلیم کانی راش",
    category: "تیشرت و تریکو",
    subCategory: "یقه هفت",
    fit: "اسلیم فیت (Slim Fit)",
    price: 610000,
    oldPrice: 720000,
    tag: "تخفیف",
    isSale: true,
    desc: "تیشرت یقه هفت خوش‌فرم مناسب استفاده تک‌پوش و زیر کت",
    colors: [
      { name: "سرمه‌ای", hex: "#0f2547" },
      { name: "ذغالی", hex: "#27272a" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    image: "images/kanirush/tshirt/haft-1.jpg"
  },
  {
    id: 6,
    gender: "مردانه",
    brand: "Equal",
    name: "تیشرت لانگ باکسی اکوال",
    category: "تیشرت و تریکو",
    subCategory: "لانگ و باکسی",
    fit: "باکسی و لش (Boxy)",
    price: 680000,
    oldPrice: 790000,
    tag: "فروش ویژه",
    isSale: true,
    desc: "تیشرت قواره‌دار استریت برند Equal با پارچه ضخیم و تنخور باکس‌فیت",
    colors: [
      { name: "ذغالی", hex: "#27272a" },
      { name: "سفید", hex: "#ffffff" }
    ],
    sizes: ["M", "L", "XL"],
    image: "images/equal/tshirt/boxy-1.jpg"
  },
  {
    id: 7,
    gender: "مردانه",
    brand: "Kook Tricot",
    name: "پولوشرت تریکو یقه‌دار کوک",
    category: "تیشرت و تریکو",
    subCategory: "پولوشرت",
    fit: "اسلیم فیت (Slim Fit)",
    price: 890000,
    oldPrice: 1050000,
    tag: "ویژه",
    isSale: true,
    desc: "بافت ظریف و خنک برند Kook Tricot با تنخور فیت و شیک",
    colors: [
      { name: "سرمه‌ای", hex: "#0f2547" },
      { name: "کرم", hex: "#d6d3d1" },
      { name: "مشکی", hex: "#18181b" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    image: "images/kook/tricot/polo-1.jpg"
  },
  {
    id: 8,
    gender: "مردانه",
    brand: "Eight",
    name: "تیشرت آستین بلند Eight",
    category: "تیشرت و تریکو",
    subCategory: "آستین بلند",
    fit: "اسلیم (Slim)",
    price: 690000,
    oldPrice: null,
    tag: "جدید",
    isSale: false,
    desc: "تیشرت آستین بلند نخی مناسب بهار و پاییز",
    colors: [
      { name: "مشکی", hex: "#111111" },
      { name: "طوسی", hex: "#71717a" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    image: "images/eight/tshirt/boland-1.jpg"
  },

  // ---------- شلوار و جین مردانه ----------
  {
    id: 9,
    gender: "مردانه",
    brand: "Aymin Selection",
    name: "شلوار جین اسلیم فیت سرمه‌ای",
    category: "شلوار و جین",
    subCategory: "شلوار جین",
    fit: "اسلیم فیت (Slim Fit)",
    price: 1290000,
    oldPrice: null,
    tag: "پرفروش",
    isSale: false,
    desc: "جین کشی باکیفیت با رنگ ثابت و دوخت مقاوم",
    colors: [
      { name: "سرمه‌ای تیره", hex: "#172554" },
      { name: "ذغالی", hex: "#27272a" }
    ],
    sizes: ["30", "31", "32", "33", "34", "36"],
    image: "images/pants/slimfit-1.jpg"
  },
  {
    id: 10,
    gender: "مردانه",
    brand: "Aymin Selection",
    name: "شلوار جین مام فیت آبی یخی",
    category: "شلوار و جین",
    subCategory: "شلوار جین",
    fit: "مام فیت (Mom Fit)",
    price: 1350000,
    oldPrice: 1520000,
    tag: "ترند فصل",
    isSale: true,
    desc: "جین مام فیت استاندارد با تنخور آزاد روی ران و دمپای جمع‌تر",
    colors: [
      { name: "آبی یخی", hex: "#93c5fd" },
      { name: "آبی جین", hex: "#2563eb" }
    ],
    sizes: ["30", "31", "32", "33", "34", "36"],
    image: "images/pants/momfit-1.jpg"
  },
  {
    id: 11,
    gender: "مردانه",
    brand: "Aymin Selection",
    name: "شلوار جین مام استایل کلاسیک",
    category: "شلوار و جین",
    subCategory: "شلوار جین",
    fit: "مام استایل (Mom Style)",
    price: 1380000,
    oldPrice: null,
    tag: "جدید",
    isSale: false,
    desc: "جین مام استایل فاق بلند و راحت با پارچه دنیم سنگ‌شور شده",
    colors: [
      { name: "آبی روشن", hex: "#60a5fa" },
      { name: "طوسی ذغالی", hex: "#3f3f46" }
    ],
    sizes: ["30", "32", "34", "36"],
    image: "images/pants/momstyle-1.jpg"
  },
  {
    id: 12,
    gender: "مردانه",
    brand: "Aymin Selection",
    name: "شلوار جین نیم‌بگ استریت",
    category: "شلوار و جین",
    subCategory: "شلوار جین",
    fit: "نیم‌بگ (Semi-Baggy)",
    price: 1420000,
    oldPrice: null,
    tag: "پرفروش",
    isSale: false,
    desc: "تنخور نیم‌بگ بسیار پرطرفدار، نه بیش از حد گشاد و نه تنگ",
    colors: [
      { name: "آبی سنگی", hex: "#3b82f6" },
      { name: "مشکی", hex: "#18181b" }
    ],
    sizes: ["30", "31", "32", "33", "34", "36"],
    image: "images/pants/semibaggy-1.jpg"
  },
  {
    id: 13,
    gender: "مردانه",
    brand: "Aymin Selection",
    name: "شلوار جین بگ واید لگ",
    category: "شلوار و جین",
    subCategory: "شلوار جین",
    fit: "بگ (Baggy)",
    price: 1490000,
    oldPrice: 1690000,
    tag: "فروش ویژه",
    isSale: true,
    desc: "جین بگ با قواره آزاد کامل و ایستایی عالی روی کتونی",
    colors: [
      { name: "آبی تیره", hex: "#1e40af" },
      { name: "ذغالی", hex: "#27272a" }
    ],
    sizes: ["30", "31", "32", "33", "34"],
    image: "images/pants/baggy-1.jpg"
  },
  {
    id: 14,
    gender: "مردانه",
    brand: "Aymin Selection",
    name: "شلوار کتان رگولار کلاسیک",
    category: "شلوار و جین",
    subCategory: "شلوار کتان",
    fit: "رگولار فیت (Regular Fit)",
    price: 1180000,
    oldPrice: null,
    tag: "",
    isSale: false,
    desc: "کتان کشی نرم با ایستایی مرتب مناسب محل کار و مهمانی",
    colors: [
      { name: "کرم", hex: "#d6d3d1" },
      { name: "سرمه‌ای", hex: "#0f2547" },
      { name: "مشکی", hex: "#111111" }
    ],
    sizes: ["31", "32", "33", "34", "36"],
    image: "images/pants/chino-regular-1.jpg"
  },
  {
    id: 15,
    gender: "مردانه",
    brand: "Aymin Selection",
    name: "شلوار کارگو جیب‌دار راسته",
    category: "شلوار و جین",
    subCategory: "شلوار کارگو و اسلش",
    fit: "راسته (Straight)",
    price: 1250000,
    oldPrice: null,
    tag: "جدید",
    isSale: false,
    desc: "شلوار کتان کارگو با ۶ جیب کاربردی و دوخت مقاوم",
    colors: [
      { name: "سبز ارتشی", hex: "#3f6212" },
      { name: "مشکی", hex: "#18181b" }
    ],
    sizes: ["30", "32", "34", "36"],
    image: "images/pants/cargo-1.jpg"
  },

  // ---------- کت، هودی و زمستانه ----------
  {
    id: 16,
    gender: "مردانه",
    brand: "Aymin Selection",
    name: "هودی دورس سه‌نخ ضخیم",
    category: "کت و هودی",
    subCategory: "هودی و دورس",
    fit: "باکسی و لش (Boxy)",
    price: 1380000,
    oldPrice: 1590000,
    tag: "فروش ویژه",
    isSale: true,
    desc: "دورس سه‌نخ داخل کرکی گرم با کلاه دولایه",
    colors: [
      { name: "مشکی", hex: "#111111" },
      { name: "طوسی", hex: "#9ca3af" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    image: "images/outerwear/hoodie-1.jpg"
  },
  {
    id: 17,
    gender: "مردانه",
    brand: "Aymin Selection",
    name: "کت جین مردانه کلاسیک",
    category: "کت و هودی",
    subCategory: "کت جین و کتان",
    fit: "رگولار فیت (Regular Fit)",
    price: 1890000,
    oldPrice: null,
    tag: "جدید",
    isSale: false,
    desc: "کت دنیم ضخیم با دکمه‌های فلزی مقاوم و جیب‌های سینه",
    colors: [
      { name: "آبی جین", hex: "#1d4ed8" },
      { name: "ذغالی", hex: "#3f3f46" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    image: "images/outerwear/jacket-1.jpg"
  },

  // ---------- کفش، کمربند و جوراب مردانه ----------
  {
    id: 18,
    gender: "مردانه",
    brand: "Aymin Selection",
    name: "کتونی روزمره و اسنیکرز مردانه",
    category: "کفش، کمربند و جوراب",
    subCategory: "کفش و کتونی",
    fit: "رگولار فیت (Regular Fit)",
    price: 1950000,
    oldPrice: 2250000,
    tag: "پرفروش",
    isSale: true,
    desc: "کتونی سبک و طبی با زیره نرم مناسب پیاده‌روی و استایل روزمره",
    colors: [
      { name: "سفید", hex: "#ffffff" },
      { name: "مشکی", hex: "#111111" }
    ],
    sizes: ["40", "41", "42", "43", "44"],
    image: "images/shoes/1.jpg"
  },
  {
    id: 19,
    gender: "مردانه",
    brand: "Aymin Selection",
    name: "کمربند چرم اسپرت و رسمی",
    category: "کفش، کمربند و جوراب",
    subCategory: "کمربند",
    fit: "رگولار فیت (Regular Fit)",
    price: 490000,
    oldPrice: null,
    tag: "جدید",
    isSale: false,
    desc: "کمربند چرم مقاوم با سگک فلزی ضدزنگ مناسب شلوار جین و کتان",
    colors: [
      { name: "مشکی", hex: "#111111" },
      { name: "قهوه‌ای تیره", hex: "#451a03" }
    ],
    sizes: ["105", "110", "115", "120"],
    image: "images/accessories/belt-1.jpg"
  },
  {
    id: 20,
    gender: "مردانه",
    brand: "Aymin Selection",
    name: "پک ۳ عددی جوراب نخ‌پنبه مردانه",
    category: "کفش، کمربند و جوراب",
    subCategory: "جوراب",
    fit: "رگولار فیت (Regular Fit)",
    price: 240000,
    oldPrice: 290000,
    tag: "اقتصادی",
    isSale: true,
    desc: "جوراب نخ‌پنبه بدون تعریق و ضدحساسیت با کش راحت",
    colors: [
      { name: "مشکی و سفید", hex: "#18181b" },
      { name: "رنگبندی", hex: "#475569" }
    ],
    sizes: ["فری سایز (39-44)"],
    image: "images/accessories/socks-1.jpg"
  },

  // ---------- بخش بچگانه ----------
  {
    id: 21,
    gender: "بچگانه",
    brand: "Aymin Kids",
    name: "ست تیشرت و شلوارک نخی بچگانه",
    category: "ست راحتی و اسپرت",
    subCategory: "ست تیشرت و شلوارک",
    fit: "رگولار فیت (Regular Fit)",
    price: 620000,
    oldPrice: 740000,
    tag: "جدید بچگانه",
    isSale: true,
    desc: "پارچه ۱۰۰٪ نخ‌پنبه ضدحساسیت مخصوص پوست لطیف کودکان",
    colors: [
      { name: "آبی", hex: "#3b82f6" },
      { name: "خردلی", hex: "#eab308" }
    ],
    sizes: ["2-4 سال", "4-6 سال", "6-8 سال", "8-10 سال"],
    image: "images/kids/set-1.jpg"
  },
  {
    id: 22,
    gender: "بچگانه",
    brand: "Aymin Kids",
    name: "پیراهن کتان اسپرت بچگانه",
    category: "پیراهن بچگانه",
    subCategory: "پیراهن بچگانه",
    fit: "رگولار فیت (Regular Fit)",
    price: 580000,
    oldPrice: null,
    tag: "پرفروش",
    isSale: false,
    desc: "پیراهن نرم و شیک بچگانه مناسب مهمانی و استایل روزمره",
    colors: [
      { name: "سفید", hex: "#f8fafc" },
      { name: "سرمه‌ای", hex: "#1e3a8a" }
    ],
    sizes: ["4-6 سال", "6-8 سال", "8-10 سال", "10-12 سال"],
    image: "images/kids/shirt-1.jpg"
  },
  {
    id: 23,
    gender: "بچگانه",
    brand: "Aymin Kids",
    name: "شلوار جین کشی بچگانه کمرکش",
    category: "شلوار بچگانه",
    subCategory: "جین بچگانه",
    fit: "راسته (Straight)",
    price: 690000,
    oldPrice: null,
    tag: "",
    isSale: false,
    desc: "شلوار جین نرم با کمر کشی قابل تنظیم برای راحتی کامل کودک",
    colors: [
      { name: "آبی جین", hex: "#2563eb" },
      { name: "ذغالی", hex: "#3f3f46" }
    ],
    sizes: ["2-4 سال", "4-6 سال", "6-8 سال", "8-10 سال", "10-12 سال"],
    image: "images/kids/pants-1.jpg"
  },
  {
    id: 24,
    gender: "بچگانه",
    brand: "Aymin Kids",
    name: "هودی دورس گرم بچگانه",
    category: "هودی و کاپشن بچگانه",
    subCategory: "هودی بچگانه",
    fit: "باکسی و لش (Boxy)",
    price: 750000,
    oldPrice: 890000,
    tag: "فروش ویژه",
    isSale: true,
    desc: "هودی داخل کرکی گرم و نرم مناسب پاییز و زمستان",
    colors: [
      { name: "آجری", hex: "#b91c1c" },
      { name: "طوسی", hex: "#9ca3af" }
    ],
    sizes: ["4-6 سال", "6-8 سال", "8-10 سال", "10-12 سال"],
    image: "images/kids/hoodie-1.jpg"
  },
  {
    id: 25,
    gender: "بچگانه",
    brand: "Aymin Kids",
    name: "کتونی سبک و راحت بچگانه",
    category: "کفش، کمربند و جوراب بچگانه",
    subCategory: "کفش بچگانه",
    fit: "رگولار فیت (Regular Fit)",
    price: 880000,
    oldPrice: null,
    tag: "جدید",
    isSale: false,
    desc: "کفش سبک با بند چسبی آسان برای پوشیدن راحت کودکان",
    colors: [
      { name: "سفید و آبی", hex: "#60a5fa" },
      { name: "مشکی", hex: "#111111" }
    ],
    sizes: ["26", "28", "30", "32", "34"],
    image: "images/kids/shoes-1.jpg"
  },
  {
    id: 26,
    gender: "بچگانه",
    brand: "Aymin Kids",
    name: "پک جوراب فانتزی نخی بچگانه",
    category: "کفش، کمربند و جوراب بچگانه",
    subCategory: "جوراب بچگانه",
    fit: "رگولار فیت (Regular Fit)",
    price: 185000,
    oldPrice: null,
    tag: "",
    isSale: false,
    desc: "جوراب نخی نرم با طرح‌های جذاب بچگانه",
    colors: [
      { name: "رنگبندی", hex: "#f59e0b" }
    ],
    sizes: ["2-5 سال", "6-10 سال"],
    image: "images/kids/socks-1.jpg"
  }
];
