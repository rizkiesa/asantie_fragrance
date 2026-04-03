import { Product } from "./types";

export const ASSETS = {
  LOGO: "/asset/logo-removebg-preview.png",
  HERO_BG: "/asset/thumbnail.png",
  PRODUCT_1: "/asset/eclat.png",
  PRODUCT_2: "/asset/product.png",
  DESIGN_REF: "/asset/thumbnail.png",
};

export const CONFIG = {
  WHATSAPP_NUMBER: import.meta.env.VITE_WHATSAPP_NUMBER || "6281223086832",
  REFERRAL_CODE: import.meta.env.VITE_REFERRAL_CODE || "ASANTIE10",
  REFERRAL_DISCOUNT: parseFloat(
    import.meta.env.VITE_REFERRAL_DISCOUNT || "0.1",
  ),
};

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "ÉCLAT ELIXIR",
    slug: "eclat-elixir",
    description: "Aroma bunga yang memikat dengan sentuhan kayu cendana.",
    longDescription:
      "Éclat Elixir adalah perwujudan kemewahan dalam botol. Dirancang untuk wanita yang percaya diri, parfum ini membuka dengan kesegaran Bergamot yang cerah, diikuti oleh jantung Jasmine yang romantis, dan ditutup dengan kehangatan Sandalwood yang tahan lama.",
    price: 1250000,
    image: ASSETS.PRODUCT_1,
    category: "Floral",
    gender: "Wanita",
    collection: "Signature Series",
    ingredients: ["Alcohol Denat", "Parfum", "Aqua", "Linalool", "Limonene"],
    notes: {
      top: "Bergamot, Lemon",
      middle: "Jasmine, Rose",
      base: "Sandalwood, Musk",
    },
    reviews: [
      {
        id: "r1",
        user: "Sarah Adriana",
        rating: 5,
        comment: "Benar-benar mewah dan tahan lama!",
        date: "2024-03-15",
      },
      {
        id: "r2",
        user: "Maya K.",
        rating: 4,
        comment: "Wangi floralnya sangat elegan.",
        date: "2024-03-10",
      },
    ],
  },
  {
    id: "2",
    name: "MARIGOLD GOLD",
    slug: "marigold-gold",
    description: "Kehangatan Amber dan manisnya Vanilla yang eksotis.",
    longDescription:
      "Terinspirasi oleh matahari terbenam di taman tropis, Marigold Gold menawarkan aroma Oriental yang kaya. Perpaduan Amber dan Vanilla menciptakan aura yang hangat dan mengundang, sempurna untuk acara malam yang istimewa.",
    price: 1450000,
    image: ASSETS.PRODUCT_2,
    category: "Oriental",
    gender: "Unisex",
    collection: "Signature Series",
    ingredients: ["Alcohol Denat", "Parfum", "Coumarin", "Benzyl Benzoate"],
    notes: {
      top: "Saffron, Cinnamon",
      middle: "Marigold, Honey",
      base: "Amber, Vanilla, Patchouli",
    },
    reviews: [
      {
        id: "r3",
        user: "Budi Santoso",
        rating: 5,
        comment: "Parfum unisex terbaik yang pernah saya coba.",
        date: "2024-03-20",
      },
    ],
  },
  {
    id: "3",
    name: "ASANTIE NOIR",
    slug: "asantie-noir",
    description: "Misteri Oud dan Musk yang maskulin namun lembut.",
    longDescription:
      "Asantie Noir adalah aroma bagi mereka yang menyukai misteri. Dengan dominasi Oud dan Musk, parfum ini memberikan kesan yang kuat, berwibawa, namun tetap memiliki sisi lembut yang menarik perhatian.",
    price: 1650000,
    image: ASSETS.PRODUCT_1,
    category: "Woody",
    gender: "Pria",
    collection: "Signature Series",
    ingredients: ["Alcohol Denat", "Parfum", "Evernia Prunastri Extract"],
    notes: {
      top: "Black Pepper, Cardamom",
      middle: "Oud, Cedarwood",
      base: "Musk, Leather, Vetiver",
    },
    reviews: [],
  },
  {
    id: "4",
    name: "CITRUS BREEZE",
    slug: "citrus-breeze",
    description: "Kesegaran jeruk yang membangkitkan semangat.",
    longDescription:
      "Citrus Breeze membawa energi positif ke dalam hari Anda. Campuran berbagai jenis jeruk memberikan kesegaran instan yang bertahan lama, cocok untuk aktivitas luar ruangan.",
    price: 950000,
    image: ASSETS.PRODUCT_2,
    category: "Citrus",
    gender: "Unisex",
    collection: "Fresh Collection",
    ingredients: ["Alcohol Denat", "Parfum", "Citral", "Geraniol"],
    notes: {
      top: "Grapefruit, Mandarin",
      middle: "Neroli, Basil",
      base: "Ambergris, Vetiver",
    },
    reviews: [],
  },
];

export const COLORS = {
  GOLD: "#D4AF37",
  PINK: "#B8005A",
  BLACK: "#0A0A0A",
  WHITE: "#FFFFFF",
};
