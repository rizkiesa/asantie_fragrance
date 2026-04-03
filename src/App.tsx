/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingBag,
  Menu,
  X,
  Instagram,
  Facebook,
  Twitter,
  ArrowRight,
  Star,
  Search,
  Filter,
  ChevronLeft,
  Droplets,
  Wind,
  Leaf,
  Sun,
  Trash2,
  Plus,
  Minus,
  CreditCard,
  Tag,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { ASSETS, PRODUCTS, CONFIG } from "./constants";
import { Product, AromaCategory, Gender, CartItem } from "./types";

const Navbar = ({
  onNavigate,
  currentView,
  cartCount,
  onOpenCart,
}: {
  onNavigate: (view: string) => void;
  currentView: string;
  cartCount: number;
  onOpenCart: () => void;
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled || currentView !== "home" ? "bg-black/90 backdrop-blur-md py-4 shadow-xl" : "bg-transparent py-6"}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate("home")}
        >
          <img src={ASSETS.LOGO} alt="ASantie Logo" className="h-12 w-auto" />
        </div>

        <div className="hidden md:flex items-center gap-10">
          {["KOLEKSI", "CERITA", "BUTIK", "KONTAK"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs tracking-[0.2em] font-medium hover:text-[#D4AF37] transition-colors"
              onClick={(e) => {
                if (currentView !== "home") {
                  e.preventDefault();
                  onNavigate("home");
                  setTimeout(() => {
                    const el = document.getElementById(item.toLowerCase());
                    el?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }
              }}
            >
              {item}
            </a>
          ))}
          <button
            onClick={onOpenCart}
            aria-label="Buka keranjang belanja"
            className="p-2 hover:bg-white/10 rounded-full transition-colors relative"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-[#B8005A] text-white text-[8px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-black/95 border-t border-white/10 py-8 flex flex-col items-center gap-6 md:hidden overflow-hidden"
          >
            {["KOLEKSI", "CERITA", "BUTIK", "KONTAK"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm tracking-widest"
                onClick={() => {
                  setIsMenuOpen(false);
                  onNavigate("home");
                }}
              >
                {item}
              </a>
            ))}
            <button
              onClick={() => {
                setIsMenuOpen(false);
                onOpenCart();
              }}
              className="flex items-center gap-2 text-sm tracking-widest text-[#D4AF37]"
            >
              <ShoppingBag size={18} /> KERANJANG ({cartCount})
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({
  onExplore,
  onStartQuiz,
}: {
  onExplore: () => void;
  onStartQuiz: () => void;
}) => {
  return (
    <section className="relative min-h-[85vh] md:min-h-screen flex items-center justify-center pt-16 md:pt-20 overflow-hidden bg-[#0A0A0A]">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-20 z-0"
      >
        <source src={ASSETS.VIDEO_BG} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/60 via-[#0A0A0A]/40 to-[#0A0A0A] z-0" />

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] md:w-[800px] h-[200px] md:h-[800px] bg-[#B8005A]/10 rounded-full blur-[60px] md:blur-[120px] z-[1]" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-6 md:gap-12 relative z-10 py-6 md:py-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center lg:text-left order-2 lg:order-1"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-6">
              <span className="w-8 h-[1px] bg-[#D4AF37]" />
              <h2 className="text-[#D4AF37] tracking-[0.5em] text-[10px] md:text-sm font-bold">
                ASANTIE PERFUME COLLECTION
              </h2>
            </div>
            <h1 className="font-serif text-3xl md:text-7xl xl:text-8xl mb-4 md:mb-8 leading-[1.1] text-white">
              ASANTIE — <br />
              <span className="text-[#B8005A] italic">KEAJAIBAN</span> <br />
              DALAM SETIAP TETES
            </h1>
            <p className="text-gray-400 text-sm md:text-xl mb-8 md:mb-12 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Temukan Aroma Keanggunan Abadi yang dirancang untuk memancarkan
              aura kemewahan dan kepercayaan diri Anda.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 md:gap-6">
              <button
                onClick={onExplore}
                className="w-full sm:w-auto bg-[#D4AF37] text-black px-8 md:px-12 py-3 md:py-4 rounded-sm font-bold tracking-[0.2em] text-xs hover:bg-[#f3e5ab] transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.3)]"
              >
                BELI SEKARANG
              </button>
              <button
                onClick={onStartQuiz}
                className="w-full sm:w-auto flex items-center justify-center gap-2 border border-[#B8005A] text-[#B8005A] px-8 md:px-12 py-3 md:py-4 rounded-sm font-bold tracking-[0.2em] text-xs hover:bg-[#B8005A]/10 transition-all group"
              >
                <Sparkles
                  size={16}
                  className="group-hover:rotate-12 transition-transform"
                />
                FRAGRANCE FINDER
              </button>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative hidden lg:flex flex-col items-center gap-8 order-1 lg:order-2"
        >
          {/* Main Hero Asset (input_file_1.png) */}
          <div className="relative w-full max-w-[600px] aspect-square mx-auto">
            <img
              src={ASSETS.HERO_BG}
              alt="Asantie Featured Fragrance"
              className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(184,0,90,0.3)]"
            />
            {/* Decorative Elements */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-r-2 border-b-2 border-[#D4AF37]/30" />
            <div className="absolute -top-4 -left-4 w-32 h-32 border-l-2 border-t-2 border-[#B8005A]/30" />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-4">
            {[ASSETS.PRODUCT_1, ASSETS.PRODUCT_2, ASSETS.HERO_BG].map(
              (img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="w-16 h-16 rounded-full border border-white/10 overflow-hidden bg-white/5 hover:border-[#D4AF37] transition-colors cursor-pointer"
                >
                  <img
                    src={img}
                    alt={`Koleksi ASantie ${i + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </motion.div>
              ),
            )}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-[#D4AF37] to-transparent" />
        <span className="text-[8px] md:text-[10px] tracking-[0.3em] text-[#D4AF37]">
          SCROLL
        </span>
      </motion.div>
    </section>
  );
};

const ProductCard = ({
  product,
  onClick,
}: {
  product: Product;
  onClick: () => void;
  key?: any;
}) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    whileHover={{ y: -15 }}
    transition={{ duration: 0.5 }}
    className="group relative bg-[#1A1A1A] border border-white/5 p-3 md:p-6 rounded-xl md:rounded-2xl overflow-hidden cursor-pointer shadow-2xl"
    onClick={onClick}
  >
    <div className="aspect-[3/4] mb-3 md:mb-6 overflow-hidden rounded-lg md:rounded-xl bg-white/5 relative">
      <motion.img
        src={product.image}
        alt={product.name}
        whileHover={{ scale: 1.15, rotate: 2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-black/60 backdrop-blur-md px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[8px] md:text-[10px] tracking-widest text-[#D4AF37] border border-[#D4AF37]/30 z-10">
        {product.category.toUpperCase()}
      </div>
    </div>
    <div className="text-center relative z-10">
      <h3 className="font-serif text-base md:text-2xl mb-1 md:mb-2 text-[#D4AF37] group-hover:text-white transition-colors">
        {product.name}
      </h3>
      <p className="text-gray-400 text-[10px] md:text-sm mb-2 md:mb-4 italic line-clamp-1 group-hover:text-gray-300 transition-colors">
        {product.description}
      </p>
      <div className="flex items-center justify-center gap-1 md:gap-2 mb-3 md:mb-6">
        <span className="h-[1px] w-2 md:w-4 bg-white/10" />
        <p className="text-white text-xs md:text-base font-bold tracking-wider md:tracking-widest">
          Rp {product.price.toLocaleString()}
        </p>
        <span className="h-[1px] w-2 md:w-4 bg-white/10" />
      </div>
      <button className="w-full py-2 md:py-3 bg-transparent border border-[#B8005A] text-[#B8005A] group-hover:bg-[#B8005A] group-hover:text-white transition-all text-[10px] md:text-sm font-bold tracking-wider md:tracking-widest rounded-sm overflow-hidden relative">
        <span className="relative z-10">LIHAT DETAIL</span>
        <motion.div className="absolute inset-0 bg-[#B8005A] -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
      </button>
    </div>
  </motion.div>
);

const Collection = ({
  onProductClick,
}: {
  onProductClick: (p: Product) => void;
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    AromaCategory | "All"
  >("All");
  const [selectedGender, setSelectedGender] = useState<Gender | "All">("All");

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchesGender =
        selectedGender === "All" || p.gender === selectedGender;
      return matchesSearch && matchesCategory && matchesGender;
    });
  }, [searchQuery, selectedCategory, selectedGender]);

  return (
    <section id="koleksi" className="py-12 md:py-24 px-4 md:px-6 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-[#D4AF37] tracking-[0.3em] text-xs md:text-sm mb-2 md:mb-4">
            SIGNATURE SERIES
          </h2>
          <h3 className="font-serif text-2xl md:text-6xl mb-6 md:mb-8">
            KOLEKSI KAMI
          </h3>

          {/* Search & Filter UI */}
          <div className="flex flex-col gap-3 md:gap-6 md:flex-row items-stretch md:items-center justify-center max-w-4xl mx-auto mt-6 md:mt-12 bg-[#151515] p-4 md:p-6 rounded-xl border border-white/5">
            <div className="relative w-full md:flex-1">
              <Search
                className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 text-gray-500"
                size={16}
              />
              <input
                type="text"
                placeholder="Cari parfum..."
                className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 md:py-3 pl-10 md:pl-12 pr-4 text-xs md:text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 md:gap-4 w-full md:w-auto">
              <div className="hidden md:flex items-center gap-2 text-xs tracking-widest text-gray-400">
                <Filter size={14} /> FILTER:
              </div>
              <div className="grid grid-cols-2 sm:flex gap-2 w-full sm:w-auto">
                <select
                  className="w-full sm:w-auto bg-black/40 border border-white/10 rounded-lg py-2.5 md:py-3 px-3 md:px-4 text-[10px] md:text-xs tracking-widest focus:outline-none focus:border-[#D4AF37]"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as any)}
                >
                  <option value="All">SEMUA AROMA</option>
                  <option value="Floral">FLORAL</option>
                  <option value="Woody">WOODY</option>
                  <option value="Oriental">ORIENTAL</option>
                  <option value="Fresh">FRESH</option>
                  <option value="Citrus">CITRUS</option>
                </select>
                <select
                  className="w-full sm:w-auto bg-black/40 border border-white/10 rounded-lg py-2.5 md:py-3 px-3 md:px-4 text-[10px] md:text-xs tracking-widest focus:outline-none focus:border-[#D4AF37]"
                  value={selectedGender}
                  onChange={(e) => setSelectedGender(e.target.value as any)}
                >
                  <option value="All">SEMUA GENDER</option>
                  <option value="Pria">PRIA</option>
                  <option value="Wanita">WANITA</option>
                  <option value="Unisex">UNISEX</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onClick={() => onProductClick(p)}
              />
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 italic tracking-widest">
              Tidak ada produk yang ditemukan.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

const CartDrawer = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemove,
  onCheckout,
}: {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}) => {
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0F0F0F] z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-4 md:p-6 border-b border-white/5 flex justify-between items-center">
              <h3 className="font-serif text-xl md:text-2xl tracking-wide">
                KERANJANG
              </h3>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4">
                  <ShoppingBag size={48} className="text-gray-700" />
                  <p className="text-gray-500 italic tracking-widest">
                    Keranjang Anda kosong.
                  </p>
                  <button
                    onClick={onClose}
                    className="text-[#D4AF37] text-xs font-bold tracking-[0.2em] hover:underline"
                  >
                    MULAI BELANJA
                  </button>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {cart.map((item, i) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex gap-4 group"
                    >
                      <div className="w-20 h-24 bg-white/5 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-sm font-bold tracking-widest mb-1">
                            {item.product.name}
                          </h4>
                          <p className="text-[10px] text-gray-500 tracking-widest mb-2">
                            {item.product.collection.toUpperCase()}
                          </p>
                          <p className="text-[#D4AF37] text-xs font-bold">
                            Rp {item.product.price.toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-white/10 rounded-sm">
                            <button
                              onClick={() =>
                                onUpdateQuantity(item.product.id, -1)
                              }
                              className="p-1 hover:bg-white/5 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="px-3 text-xs font-bold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                onUpdateQuantity(item.product.id, 1)
                              }
                              className="p-1 hover:bg-white/5 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <button
                            onClick={() => onRemove(item.product.id)}
                            className="text-gray-600 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 md:p-6 border-t border-white/5 bg-black/40">
                <div className="flex justify-between items-center mb-4 md:mb-6">
                  <span className="text-gray-400 text-[10px] md:text-xs tracking-widest">
                    TOTAL
                  </span>
                  <span className="text-lg md:text-xl font-bold text-[#D4AF37]">
                    Rp {total.toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={onCheckout}
                  className="w-full py-3 md:py-4 bg-[#D4AF37] text-black font-bold tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs hover:bg-[#f3e5ab] transition-all"
                >
                  CHECKOUT SEKARANG
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Checkout = ({
  cart,
  onBack,
  onComplete,
}: {
  cart: CartItem[];
  onBack: () => void;
  onComplete: () => void;
}) => {
  const [referralCode, setReferralCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const handleApplyReferral = () => {
    if (referralCode.toUpperCase() === CONFIG.REFERRAL_CODE.toUpperCase()) {
      setDiscount(subtotal * CONFIG.REFERRAL_DISCOUNT);
    } else {
      setDiscount(0);
    }
  };

  const total = subtotal - discount;

  const handleWhatsAppCheckout = () => {
    const phoneNumber = CONFIG.WHATSAPP_NUMBER;
    let message = "*PESANAN BARU ASANTIE PARFUME*\n\n";
    message += "Daftar Pesanan:\n";
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.product.name} (${item.quantity}x) - Rp ${(item.product.price * item.quantity).toLocaleString()}\n`;
    });
    message += `\n*Subtotal:* Rp ${subtotal.toLocaleString()}`;
    if (discount > 0) {
      message += `\n*Diskon (Kode: ${referralCode.toUpperCase()}):* -Rp ${discount.toLocaleString()}`;
    }
    message += `\n*TOTAL AKHIR:* Rp ${total.toLocaleString()}\n\n`;
    message += "Mohon konfirmasi pesanan saya. Terima kasih.";

    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
      "_blank",
    );
    onComplete();
  };

  return (
    <div className="pt-24 pb-16 px-4 md:pt-32 md:pb-24 md:px-6 bg-[#0A0A0A] min-h-screen">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#D4AF37] hover:gap-4 transition-all tracking-widest text-xs font-bold mb-6 md:mb-12"
        >
          <ChevronLeft size={18} /> KEMBALI
        </button>

        <h1 className="font-serif text-3xl md:text-4xl lg:text-6xl mb-6 md:mb-12 text-white text-center">
          CHECKOUT
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-[#0F0F0F] border border-white/5 rounded-xl md:rounded-2xl p-4 md:p-8">
              <h3 className="text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] font-bold text-white mb-4 md:mb-8 border-b border-white/5 pb-3 md:pb-4">
                RINGKASAN PESANAN
              </h3>
              <div className="space-y-4 md:space-y-6">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex justify-between items-center"
                  >
                    <div className="flex gap-3 md:gap-4 items-center">
                      <div className="w-12 h-16 md:w-16 md:h-20 bg-white/5 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-[10px] md:text-sm font-bold tracking-wider md:tracking-widest truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-[9px] md:text-[10px] text-gray-500 tracking-widest">
                          {item.quantity}x @ Rp{" "}
                          {item.product.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <p className="text-[10px] md:text-sm font-bold text-white flex-shrink-0">
                      Rp {(item.product.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0F0F0F] border border-white/5 rounded-xl md:rounded-2xl p-4 md:p-8">
              <h3 className="text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] font-bold text-white mb-4 md:mb-6 flex items-center gap-2">
                <Tag size={14} className="text-[#D4AF37]" /> KODE REFERRAL
              </h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="text"
                  placeholder="Masukkan kode (Contoh: ASANTIE10)"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                  className="bg-white/5 border border-white/10 px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm w-full focus:outline-none focus:border-[#D4AF37] text-white"
                />
                <button
                  onClick={handleApplyReferral}
                  className="bg-white/10 text-white px-4 md:px-6 py-2.5 md:py-3 text-[10px] md:text-xs font-bold tracking-wider md:tracking-widest hover:bg-white/20 transition-colors whitespace-nowrap"
                >
                  TERAPKAN
                </button>
              </div>
              {discount > 0 && (
                <p className="text-green-500 text-[10px] tracking-widest mt-2 font-bold">
                  KODE BERHASIL DITERAPKAN! DISKON 10%
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-[#151515] border border-[#D4AF37]/20 rounded-xl md:rounded-2xl p-4 md:p-8 sticky top-24 md:top-32">
              <h3 className="text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] font-bold text-white mb-4 md:mb-8">
                TOTAL PEMBAYARAN
              </h3>
              <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="text-white">
                    Rp {subtotal.toLocaleString()}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Diskon</span>
                    <span className="text-green-500">
                      -Rp {discount.toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Pengiriman</span>
                  <span className="text-white">GRATIS</span>
                </div>
                <div className="pt-3 md:pt-4 border-t border-white/10 flex justify-between items-center">
                  <span className="text-white font-bold tracking-wider md:tracking-widest text-xs md:text-sm">
                    TOTAL
                  </span>
                  <span className="text-xl md:text-2xl font-bold text-[#D4AF37]">
                    Rp {total.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={handleWhatsAppCheckout}
                className="w-full py-3.5 md:py-5 bg-[#D4AF37] text-black font-bold tracking-[0.15em] md:tracking-[0.2em] text-[10px] md:text-xs hover:bg-[#f3e5ab] transition-all flex items-center justify-center gap-2 md:gap-3 shadow-[0_0_30px_rgba(212,175,55,0.2)]"
              >
                KONFIRMASI VIA WHATSAPP
              </button>
              <p className="text-[8px] md:text-[9px] text-gray-600 text-center mt-4 md:mt-6 leading-relaxed">
                Dengan mengklik tombol di atas, Anda akan diarahkan ke WhatsApp
                untuk menyelesaikan pembayaran.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductDetail = ({
  product,
  onBack,
  onAddToCart,
  onProductClick,
}: {
  product: Product;
  onBack: () => void;
  onAddToCart: (p: Product) => void;
  onProductClick: (p: Product) => void;
}) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product]);

  return (
    <div className="pt-24 pb-16 px-4 md:pt-32 md:pb-24 md:px-6 bg-[#0A0A0A] min-h-screen">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#D4AF37] hover:gap-4 transition-all tracking-widest text-xs font-bold mb-6 md:mb-12"
        >
          <ChevronLeft size={18} /> KEMBALI KE KOLEKSI
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <div className="aspect-[3/4] md:aspect-[4/5] rounded-2xl md:rounded-3xl overflow-hidden bg-[#151515] border border-white/5 relative group shadow-2xl">
              <motion.img
                src={product.image}
                alt={product.name}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
              <span className="bg-[#B8005A]/20 text-[#B8005A] px-3 md:px-4 py-1 rounded-full text-[8px] md:text-[10px] tracking-[0.15em] md:tracking-[0.2em] font-bold border border-[#B8005A]/30">
                {product.collection.toUpperCase()}
              </span>
              <span className="text-gray-500 text-[8px] md:text-[10px] tracking-[0.15em] md:tracking-[0.2em]">
                {product.gender.toUpperCase()}
              </span>
            </div>

            <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl mb-3 md:mb-4 text-white">
              {product.name}
            </h1>
            <div className="flex items-center gap-2 mb-4 md:mb-8">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    fill={i < 4 ? "#D4AF37" : "transparent"}
                    color="#D4AF37"
                  />
                ))}
              </div>
              <span className="text-[10px] md:text-xs text-gray-500 tracking-widest">
                ({product.reviews.length} ULASAN)
              </span>
            </div>

            <p className="text-xl md:text-3xl font-bold text-[#D4AF37] mb-4 md:mb-8 tracking-wider md:tracking-widest">
              Rp {product.price.toLocaleString()}
            </p>

            <p className="text-gray-300 text-sm md:text-lg mb-8 md:mb-12 leading-relaxed font-light">
              {product.longDescription}
            </p>

            {/* Scent Notes */}
            <div className="grid grid-cols-3 gap-2 md:gap-4 mb-8 md:mb-12">
              {[
                { icon: Wind, label: "TOP NOTES", value: product.notes.top },
                {
                  icon: Leaf,
                  label: "HEART NOTES",
                  value: product.notes.middle,
                },
                { icon: Sun, label: "BASE NOTES", value: product.notes.base },
              ].map((note, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="bg-[#151515] p-2.5 md:p-4 rounded-lg md:rounded-xl border border-white/5 text-center hover:border-[#D4AF37]/50 transition-colors group"
                >
                  <note.icon
                    size={16}
                    className="mx-auto mb-1 md:mb-2 text-[#D4AF37] group-hover:scale-125 transition-transform"
                  />
                  <p className="text-[8px] md:text-[10px] text-gray-500 tracking-wider md:tracking-widest mb-0.5 md:mb-1">
                    {note.label}
                  </p>
                  <p className="text-[10px] md:text-xs font-medium">
                    {note.value}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mb-8 md:mb-12">
              <h4 className="text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] font-bold text-white mb-3 md:mb-4">
                BAHAN UTAMA
              </h4>
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {product.ingredients.map((ing, i) => (
                  <span
                    key={i}
                    className="bg-white/5 border border-white/10 px-2 md:px-3 py-0.5 md:py-1 rounded-md text-[8px] md:text-[10px] text-gray-400 tracking-wider md:tracking-widest"
                  >
                    {ing.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => onAddToCart(product)}
              className="w-full py-3.5 md:py-5 bg-[#D4AF37] text-black font-bold tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-sm hover:bg-[#f3e5ab] transition-all transform hover:scale-[1.02] mb-4 md:mb-6"
            >
              TAMBAH KE KERANJANG
            </button>
            <button
              onClick={() => {
                onAddToCart(product);
              }}
              className="w-full py-3.5 md:py-5 bg-transparent border border-white/20 text-white font-bold tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-sm hover:bg-white/5 transition-all"
            >
              BELI SEKARANG
            </button>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16 md:mt-32 border-t border-white/5 pt-12 md:pt-24">
          <h3 className="font-serif text-2xl md:text-4xl mb-8 md:mb-16 text-center">
            ULASAN PELANGGAN
          </h3>
          {product.reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              {product.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-[#151515] p-4 md:p-8 rounded-xl md:rounded-2xl border border-white/5"
                >
                  <div className="flex justify-between items-start mb-3 md:mb-4">
                    <div>
                      <h5 className="font-bold tracking-wider md:tracking-widest text-[#D4AF37] mb-1 text-xs md:text-sm">
                        {rev.user.toUpperCase()}
                      </h5>
                      <p className="text-[9px] md:text-[10px] text-gray-600 tracking-widest">
                        {rev.date}
                      </p>
                    </div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          fill={i < rev.rating ? "#D4AF37" : "transparent"}
                          color="#D4AF37"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-400 text-xs md:text-sm italic leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 italic tracking-widest">
              Belum ada ulasan untuk produk ini.
            </p>
          )}
        </div>

        {/* Related Products */}
        <div className="mt-16 md:mt-32">
          <h3 className="font-serif text-2xl md:text-4xl mb-8 md:mb-16 text-center">
            PRODUK TERKAIT
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-10">
            {PRODUCTS.filter((p) => p.id !== product.id)
              .slice(0, 3)
              .map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onClick={() => onProductClick(p)}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Story = () => {
  return (
    <section
      id="cerita"
      className="py-24 bg-[#0F0F0F] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative px-4 md:px-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative z-10 aspect-square rounded-2xl overflow-hidden border-2 border-[#D4AF37]/30"
          >
            <img
              src={ASSETS.DESIGN_REF}
              alt="Proses pembuatan parfum ASantie"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
          <div className="absolute -top-6 md:-top-10 -left-2 md:-left-10 w-24 md:w-40 h-24 md:h-40 border-l-2 border-t-2 border-[#B8005A] z-0" />
          <div className="absolute -bottom-6 md:-bottom-10 -right-2 md:-right-10 w-24 md:w-40 h-24 md:h-40 border-r-2 border-b-2 border-[#D4AF37] z-0" />
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-[#D4AF37] tracking-[0.3em] text-sm mb-4">
            WARISAN & SENI
          </h2>
          <h3 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
            DI BALIK SETIAP <br />
            <span className="text-[#B8005A]">MAHAKARYA</span>
          </h3>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed font-light">
            ASantie Parfume lahir dari hasrat untuk menciptakan aroma yang tidak
            hanya sekadar wewangian, tetapi sebuah identitas. Setiap botol
            adalah hasil dari kurasi bahan-bahan terbaik dunia, dipadukan dengan
            ketelitian seni parfum klasik.
          </p>
          <div className="grid grid-cols-2 gap-8 mb-10">
            <div>
              <h4 className="text-3xl font-serif text-[#D4AF37] mb-2">100%</h4>
              <p className="text-xs tracking-widest text-gray-500">
                BAHAN ALAMI
              </p>
            </div>
            <div>
              <h4 className="text-3xl font-serif text-[#D4AF37] mb-2">24H+</h4>
              <p className="text-xs tracking-widest text-gray-500">
                KETAHANAN AROMA
              </p>
            </div>
          </div>
          <button className="bg-white text-black px-8 py-3 rounded-sm font-bold tracking-widest hover:bg-[#D4AF37] transition-colors">
            BACA SELENGKAPNYA
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <img src={ASSETS.LOGO} alt="ASantie Logo" className="h-16 mb-8" />
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Mewujudkan kemewahan melalui aroma. ASantie Parfume adalah simbol
              keanggunan modern bagi mereka yang menghargai kualitas terbaik.
            </p>
            <div className="flex gap-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram ASantie"
              >
                <Instagram
                  className="text-gray-400 hover:text-[#D4AF37] cursor-pointer transition-colors"
                  size={20}
                />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook ASantie"
              >
                <Facebook
                  className="text-gray-400 hover:text-[#D4AF37] cursor-pointer transition-colors"
                  size={20}
                />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter ASantie"
              >
                <Twitter
                  className="text-gray-400 hover:text-[#D4AF37] cursor-pointer transition-colors"
                  size={20}
                />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-widest text-xs mb-8">
              NAVIGASI
            </h4>
            <ul className="flex flex-col gap-4 text-gray-500 text-sm">
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="#koleksi"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Koleksi
                </a>
              </li>
              <li>
                <a
                  href="#cerita"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Cerita Kami
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition-colors">
                  Butik
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-widest text-xs mb-8">
              LAYANAN
            </h4>
            <ul className="flex flex-col gap-4 text-gray-500 text-sm">
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition-colors">
                  Pengiriman
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition-colors">
                  Kebijakan Pengembalian
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition-colors">
                  Hubungi Kami
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-widest text-xs mb-8">
              NEWSLETTER
            </h4>
            <p className="text-gray-500 text-sm mb-6">
              Dapatkan info eksklusif tentang koleksi terbaru kami.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Email Anda"
                className="bg-white/5 border border-white/10 px-4 py-3 text-sm w-full focus:outline-none focus:border-[#D4AF37] text-white"
              />
              <button className="bg-[#D4AF37] text-black px-6 py-3 hover:bg-[#f3e5ab] transition-colors flex items-center justify-center">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
          <p className="text-gray-600 text-[10px] tracking-[0.2em]">
            © 2026 ASANTIE PARFUME. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] tracking-[0.2em] text-gray-600">
            <a href="#" className="hover:text-white transition-colors">
              PRIVACY POLICY
            </a>
            <a href="#" className="hover:text-white transition-colors">
              TERMS OF SERVICE
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FragranceQuiz = ({
  onComplete,
  onBack,
}: {
  onComplete: (p: Product) => void;
  onBack: () => void;
}) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const questions = [
    {
      question: "Siapa yang akan menggunakan parfum ini?",
      options: [
        { label: "Wanita", value: "Wanita", icon: "✨" },
        { label: "Pria", value: "Pria", icon: "🎩" },
        { label: "Unisex / Siapa Saja", value: "Unisex", icon: "🌓" },
      ],
    },
    {
      question: "Suasana apa yang Anda inginkan?",
      options: [
        { label: "Pagi yang Segar & Energik", value: "Fresh", icon: "☀️" },
        { label: "Malam yang Mewah & Hangat", value: "Luxurious", icon: "🌙" },
        { label: "Formal & Berwibawa", value: "Formal", icon: "🏛️" },
        { label: "Romantis & Feminin", value: "Romantic", icon: "🌹" },
      ],
    },
    {
      question: "Karakter aroma favorit Anda?",
      options: [
        { label: "Bunga (Floral)", value: "Floral", icon: "🌸" },
        { label: "Kayu (Woody/Oud)", value: "Woody", icon: "🌲" },
        { label: "Rempah & Manis (Oriental)", value: "Oriental", icon: "🏺" },
        { label: "Jeruk (Citrus)", value: "Citrus", icon: "🍋" },
      ],
    },
  ];

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Simple matching logic
      let recommended: Product;
      if (
        newAnswers[0] === "Wanita" ||
        newAnswers[1] === "Romantic" ||
        newAnswers[2] === "Floral"
      ) {
        recommended = PRODUCTS.find((p) => p.id === "1")!;
      } else if (
        newAnswers[0] === "Pria" ||
        newAnswers[1] === "Formal" ||
        newAnswers[2] === "Woody"
      ) {
        recommended = PRODUCTS.find((p) => p.id === "3")!;
      } else if (
        newAnswers[1] === "Luxurious" ||
        newAnswers[2] === "Oriental"
      ) {
        recommended = PRODUCTS.find((p) => p.id === "2")!;
      } else {
        recommended = PRODUCTS.find((p) => p.id === "4")!;
      }
      onComplete(recommended);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:pt-32 md:pb-24 md:px-6 flex items-center justify-center bg-[#0A0A0A]">
      <div className="max-w-2xl w-full">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#D4AF37] hover:gap-4 transition-all tracking-widest text-xs font-bold mb-6 md:mb-12"
        >
          <ChevronLeft size={18} /> KEMBALI
        </button>

        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-[#0F0F0F] border border-white/5 p-5 md:p-8 lg:p-12 rounded-2xl md:rounded-3xl relative overflow-hidden"
        >
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
            <motion.div
              className="h-full bg-[#B8005A]"
              initial={{ width: 0 }}
              animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
            />
          </div>

          <p className="text-[#D4AF37] text-[9px] md:text-[10px] tracking-[0.2em] md:tracking-[0.3em] font-bold mb-3 md:mb-4">
            PERTANYAAN {step + 1} DARI {questions.length}
          </p>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-white mb-6 md:mb-12">
            {questions[step].question}
          </h2>

          <div className="grid grid-cols-1 gap-3 md:gap-4">
            {questions[step].options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleAnswer(opt.value)}
                className="flex items-center gap-4 md:gap-6 p-4 md:p-6 bg-white/5 border border-white/10 rounded-xl md:rounded-2xl hover:border-[#D4AF37] hover:bg-white/10 transition-all text-left group"
              >
                <span className="text-2xl md:text-3xl group-hover:scale-125 transition-transform">
                  {opt.icon}
                </span>
                <span className="text-xs md:text-sm font-bold tracking-wider md:tracking-widest text-white">
                  {opt.label}
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState<"home" | "product" | "checkout" | "quiz">(
    "home",
  );
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigateTo = (newView: "home" | "product" | "checkout" | "quiz") => {
    setIsTransitioning(true);
    setTimeout(() => {
      setView(newView);
      setIsTransitioning(false);
      window.scrollTo(0, 0);
    }, 800);
  };

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.product.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }),
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    navigateTo("product");
  };

  const handleBackToHome = () => {
    navigateTo("home");
    setSelectedProduct(null);
  };

  const handleGoToCheckout = () => {
    setIsCartOpen(false);
    navigateTo("checkout");
  };

  const handleStartQuiz = () => {
    navigateTo("quiz");
  };

  const handleQuizComplete = (product: Product) => {
    setSelectedProduct(product);
    navigateTo("product");
  };

  const scrollToCollection = () => {
    const el = document.getElementById("koleksi");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0A0A0A] selection:bg-[#D4AF37] selection:text-black">
      <Navbar
        onNavigate={handleBackToHome}
        currentView={view}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleGoToCheckout}
      />

      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(40px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[100] bg-black/40 pointer-events-none flex items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="text-[#D4AF37]"
            >
              <RefreshCw size={40} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {view === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <Hero
              onExplore={scrollToCollection}
              onStartQuiz={handleStartQuiz}
            />
            <Collection onProductClick={handleProductClick} />
            <Story />
            <Footer />
          </motion.div>
        )}

        {view === "product" && selectedProduct && (
          <motion.div
            key="product"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <ProductDetail
              product={selectedProduct}
              onBack={handleBackToHome}
              onAddToCart={addToCart}
              onProductClick={handleProductClick}
            />
            <Footer />
          </motion.div>
        )}

        {view === "checkout" && (
          <motion.div
            key="checkout"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <Checkout
              cart={cart}
              onBack={() => navigateTo("home")}
              onComplete={() => {
                setCart([]);
                navigateTo("home");
              }}
            />
            <Footer />
          </motion.div>
        )}

        {view === "quiz" && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <FragranceQuiz
              onComplete={handleQuizComplete}
              onBack={() => navigateTo("home")}
            />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
