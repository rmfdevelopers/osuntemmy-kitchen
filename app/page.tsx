'use client';

// DESIGN DECISIONS:
// Layout Energy: editorial
// Depth Treatment: textured
// Divider Style: D-RULE
// Typography Personality: editorial

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight, 
  Menu, 
  X, 
  CheckCheck, 
  Loader2, 
  UtensilsCrossed, 
  Clock, 
  Wine, 
  ImageOff, 
  Instagram, 
  Award, 
  Users, 
  ShieldCheck 
} from 'lucide-react';

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1575234691170-7ef905812a71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  products: [
    "https://images.unsplash.com/photo-1665332195309-9d75071138f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1658853576987-23d2ca596e47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1677768061409-3d4fbd0250d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  ],
  gallery: [
    "https://images.unsplash.com/photo-1625076019815-b1a5f7e5ef1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1536392706976-e486e2ba97af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1681497885909-c7cec084e949?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1572387147902-d7d137cb0fbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1627385119158-9be107951056?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1643146001775-92cab5e7a88a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  ]
};

// Safe Image Component to prevent crashes
function SafeImage({ src, alt, fill, width, height, className, priority }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-[#1A0C08] to-[#2E1812] ${className ?? ''}`}>
        <ImageOff size={28} className="text-[#D4AF37]/30" />
      </div>
    );
  }
  return (
    <Image 
      src={src} 
      alt={alt} 
      fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} 
      priority={priority}
      onError={() => setError(true)} 
    />
  );
}

// Scroll reveal custom hook
const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Form State
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { 
      setLoading(false); 
      setSent(true); 
    }, 1500);
  };

  // Reveals
  const revealHero = useScrollReveal(0.05);
  const revealFeatures = useScrollReveal(0.1);
  const revealProducts = useScrollReveal(0.1);
  const revealGallery = useScrollReveal(0.1);
  const revealAbout = useScrollReveal(0.1);
  const revealTestimonials = useScrollReveal(0.1);
  const revealContact = useScrollReveal(0.1);

  return (
    <div className="min-h-screen selection:bg-[#D4AF37] selection:text-black bg-[#0B0503] text-white">
      
      {/* HEADER PATTERN: H2 (Elegant Transparent with Floating Glass) */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-[#0B0503]/95 backdrop-blur-md border-b border-white/5 py-4' 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center font-heading text-lg font-bold text-[#D4AF37] tracking-wider bg-[#1A0C08]">
              OK
            </span>
            <span className="font-heading text-2xl font-bold tracking-tight text-white hidden sm:inline">
              Osuntemmy <span className="text-[#D4AF37]">Kitchen</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            <a href="#hero" className="text-sm font-medium tracking-wide text-white/80 hover:text-[#D4AF37] transition">Home</a>
            <a href="#features" className="text-sm font-medium tracking-wide text-white/80 hover:text-[#D4AF37] transition">Services</a>
            <a href="#products" className="text-sm font-medium tracking-wide text-white/80 hover:text-[#D4AF37] transition">Packages</a>
            <a href="#gallery" className="text-sm font-medium tracking-wide text-white/80 hover:text-[#D4AF37] transition">Gallery</a>
            <a href="#about" className="text-sm font-medium tracking-wide text-white/80 hover:text-[#D4AF37] transition">About</a>
            <a href="#contact" className="text-sm font-medium tracking-wide text-white/80 hover:text-[#D4AF37] transition">Contact</a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a 
              href="#contact" 
              className="bg-[#D4AF37] text-black px-6 py-2.5 rounded-full font-bold text-sm tracking-wide hover:bg-white hover:text-[#B85A38] transition-all duration-300"
            >
              Book Our Services
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white hover:text-[#D4AF37] transition"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Sidebar (Solid Background Menu) */}
      <div className={`fixed inset-0 z-50 transition-all duration-500 ${
        mobileMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
        <div className={`absolute right-0 top-0 h-full w-[75%] max-w-sm bg-[#B85A38] p-8 flex flex-col justify-between transition-transform duration-500 ease-out ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div>
            <div className="flex items-center justify-between mb-12">
              <span className="font-heading text-xl font-bold tracking-tight text-white">Osuntemmy Kitchen</span>
              <button onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-black transition">
                <X size={28} />
              </button>
            </div>
            <nav className="flex flex-col gap-6">
              <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium text-white hover:text-black transition">Home</a>
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium text-white hover:text-black transition">Services</a>
              <a href="#products" onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium text-white hover:text-black transition">Packages</a>
              <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium text-white hover:text-black transition">Gallery</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium text-white hover:text-black transition">About</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium text-white hover:text-black transition">Contact</a>
            </nav>
          </div>
          <div>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center bg-white text-[#B85A38] px-6 py-4 rounded-full font-bold text-base hover:bg-black hover:text-white transition-colors"
            >
              Book Our Services
            </a>
          </div>
        </div>
      </div>

      {/* HERO SECTION: HR-A (Minimal Gradient Background + Premium Masked Decorative Image) */}
      <section 
        id="hero" 
        ref={revealHero.ref}
        className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-[#0B0503] via-[#1A0C08] to-[#B85A38]/30 px-6 overflow-hidden pt-20"
      >
        <div className="absolute top-1/4 left-1/4 w-[32rem] h-[32rem] bg-[#B85A38]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-[80px] pointer-events-none" />
        
        {/* Floating Masked Decorative Image */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.06] max-w-4xl max-h-[70vh] rounded-[4rem] overflow-hidden rotate-3">
          <SafeImage src={IMAGES.hero} alt="Osuntemmy Kitchen banquet setup" fill className="object-cover" priority />
        </div>

        <div className="relative z-10 text-center max-w-5xl">
          <h1 className={`font-heading text-5xl sm:text-7xl md:text-8xl font-black text-white leading-[0.95] tracking-tight transition-all duration-1000 ${
            revealHero.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}>
            Crafting Memorable Feasts & <span className="text-[#D4AF37]">Flawless</span> Celebrations
          </h1>
          <p className={`text-[#FAF6F0]/70 mt-8 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-200 ${
            revealHero.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}>
            From savory traditional dishes to elegant event styling, we bring your dreams to life in Osogbo and beyond.
          </p>
          <div className={`flex flex-col sm:flex-row gap-4 justify-center mt-12 transition-all duration-1000 delay-400 ${
            revealHero.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}>
            <a 
              href="#contact" 
              className="bg-[#D4AF37] text-black px-10 py-4 font-bold text-base hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 rounded-full shadow-lg"
            >
              Book Our Services
            </a>
            <a 
              href="#products" 
              className="border border-white/20 text-white px-10 py-4 font-medium text-base hover:bg-white/10 transition-all duration-300 rounded-full"
            >
              View Packages
            </a>
          </div>
        </div>
      </section>

      {/* D-RULE DIVIDER */}
      <div className="py-8 flex items-center gap-8 px-8 max-w-6xl mx-auto">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
        <span className="text-[#D4AF37] font-mono text-xs tracking-[0.4em] uppercase whitespace-nowrap opacity-70">
          OSUNTEMMY KITCHEN
        </span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
      </div>

      {/* FEATURES SECTION: F-BENTO (Asymmetric Bento Grid with contrasting treatment) */}
      <section 
        id="features" 
        ref={revealFeatures.ref} 
        className="py-28 px-6 bg-[#FAF6F0]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center md:text-left mb-14">
            <h2 className="font-heading text-4xl md:text-5xl font-black text-[#B85A38] mb-4">Why Choose Osuntemmy Kitchen</h2>
            <p className="text-[#B85A38]/70 text-lg">Impeccable taste, elegant styling, and stress-free execution.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Bento Big Card (Bespoke Catering) */}
            <div className={`md:col-span-2 bg-[#B85A38] rounded-3xl p-8 md:p-12 border border-[#B85A38]/25 hover:border-[#D4AF37]/40 transition-all duration-500 flex flex-col justify-between group min-h-[320px] transition-all duration-1000 ${
              revealFeatures.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}>
              <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <UtensilsCrossed size={32} className="text-[#D4AF37]" />
              </div>
              <div className="mt-8">
                <h3 className="font-heading text-3xl md:text-4xl font-black text-white">Bespoke Catering</h3>
                <p className="text-white/85 mt-3 text-lg leading-relaxed max-w-xl">
                  Customized local and continental menus curated specifically for your guests&apos; preferences. From smokey party Jollof to indigenous feasts cooked with traditional precision.
                </p>
              </div>
            </div>

            {/* Bento Small Card 1 (Event Planning) */}
            <div className={`bg-[#FAF6F0] rounded-3xl p-8 border border-[#B85A38]/20 hover:bg-[#B85A38]/5 transition-all duration-300 flex flex-col justify-between min-h-[320px] transition-all duration-1000 delay-200 ${
              revealFeatures.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}>
              <div className="w-12 h-12 rounded-xl bg-[#B85A38]/15 flex items-center justify-center text-[#B85A38]">
                <Clock size={24} />
              </div>
              <div className="mt-6">
                <h3 className="font-heading text-2xl font-bold text-[#B85A38]">Seamless Event Planning</h3>
                <p className="text-[#B85A38]/70 text-sm mt-2 leading-relaxed">
                  Expert coordination and flawless management from concept to completion. We manage timing, vendors, and seating meticulously.
                </p>
              </div>
            </div>

            {/* Bento Small Card 2 (Luxury Rentals) */}
            <div className={`bg-[#FAF6F0] rounded-3xl p-8 border border-[#B85A38]/20 hover:bg-[#B85A38]/5 transition-all duration-300 flex flex-col justify-between min-h-[320px] transition-all duration-1000 delay-300 ${
              revealFeatures.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}>
              <div className="w-12 h-12 rounded-xl bg-[#B85A38]/15 flex items-center justify-center text-[#B85A38]">
                <Wine size={24} />
              </div>
              <div className="mt-6">
                <h3 className="font-heading text-2xl font-bold text-[#B85A38]">Luxury Rentals</h3>
                <p className="text-[#B85A38]/70 text-sm mt-2 leading-relaxed">
                  Exquisite dinnerware, decorative props, and pristine tent setups for any event scale. Ensure your tables look pristine and luxury-focused.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BACKGROUND RHYTHM TREATMENT: Solid Dark for Products Grid */}
      {/* PRODUCTS SECTION: P-STAGGER (Alternating Editorial Rows) */}
      <section 
        id="products" 
        ref={revealProducts.ref} 
        className="py-28 px-6 bg-[#0B0503] overflow-hidden"
      >
        <div className="max-w-6xl mx-auto space-y-28">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-4xl md:text-6xl font-black text-white">Our Signature Packages</h2>
            <p className="text-white/50 text-lg mt-4">Delectable menus and premium services curated to suit your budget.</p>
          </div>

          {[
            {
              name: "Royal Party Jollof & Grill Package",
              description: "Signature smokey Nigerian party Jollof rice served with rich sides and perfectly grilled proteins.",
              price: "₦150,000",
              image: IMAGES.products[0],
              id: "pkg-1"
            },
            {
              name: "Traditional Feast Buffet",
              description: "An authentic spread of indigenous soups, swallows, and local delicacies cooked to perfection.",
              price: "₦350,000",
              image: IMAGES.products[1],
              id: "pkg-2"
            },
            {
              name: "Premium Event Canapé Selection",
              description: "Deluxe platter of gourmet small chops, localized pastries, and delicious mini-bites.",
              price: "₦75,000",
              image: IMAGES.products[2],
              id: "pkg-3"
            },
            {
              name: "Luxury Table Rental Set",
              description: "Upscale dinnerware, fine cutlery, crystal glassware, and elegant chargers to elevate your banquet tables.",
              price: "₦45,000",
              image: IMAGES.products[3],
              id: "pkg-4"
            }
          ].map((p, i) => (
            <div 
              key={p.id} 
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-20 transition-all duration-1000 ${
                revealProducts.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="w-full md:w-1/2 relative">
                <div className="aspect-[4/3] sm:aspect-[16/10] md:aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl group border border-white/10">
                  <SafeImage 
                    src={p.image} 
                    alt={p.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <div className={`absolute -bottom-6 ${i % 2 === 0 ? '-right-6' : '-left-6'} w-1/2 h-1/2 bg-[#B85A38]/10 rounded-3xl -z-10 blur-2xl`} />
              </div>
              <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'text-left' : 'md:text-right'}`}>
                <span className="font-mono text-[#D4AF37] text-xs font-bold tracking-widest uppercase mb-4 block">
                  0{i + 1} — Package Details
                </span>
                <h3 className="font-heading text-4xl md:text-5xl font-black text-white leading-tight">{p.name}</h3>
                <p className="text-white/55 mt-5 text-lg leading-relaxed">{p.description}</p>
                <div className={`mt-8 flex flex-col gap-4 ${i % 2 === 0 ? 'items-start' : 'items-start md:items-end'}`}>
                  <span className="text-3xl font-black text-[#D4AF37]">{p.price}</span>
                  <a href="#contact" className="bg-[#B85A38] text-white px-8 py-3.5 rounded-full font-bold hover:bg-[#D4AF37] hover:text-black transition-colors">
                    Order Package
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY SECTION: Simple Grid to break patterns */}
      <section 
        id="gallery" 
        ref={revealGallery.ref} 
        className="py-28 px-6 bg-[#FAF6F0]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-black text-[#B85A38]">A Glimpse of Our Artistry</h2>
            <p className="text-[#B85A38]/60 mt-3 text-lg">Stunning event designs and culinary masterpieces crafted with love.</p>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {IMAGES.gallery.map((src, i) => (
              <div 
                key={i} 
                className={`break-inside-avoid group relative rounded-3xl overflow-hidden border border-[#B85A38]/10 transition-all duration-700 ${
                  revealGallery.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <SafeImage 
                  src={src} 
                  alt={`Osuntemmy Kitchen artistry ${i + 1}`} 
                  width={600} 
                  height={400}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-[#B85A38]/35 transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION: Split Layout with Stats Column */}
      <section 
        id="about" 
        ref={revealAbout.ref} 
        className="py-28 px-6 bg-[#1A0C08]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-12 gap-16 items-center">
            
            <div className={`md:col-span-7 transition-all duration-1000 ${
              revealAbout.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
            }`}>
              <span className="text-[#D4AF37] font-mono text-xs tracking-[0.4em] uppercase mb-4 block">
                LOCAL HERITAGE, FINE EXPERIENCE
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight">
                About Osuntemmy Kitchen
              </h2>
              <p className="text-white/60 mt-6 text-lg leading-relaxed">
                Located in the heart of Osogbo, we are passionate about transforming celebrations into elegant memories. Through precise event planning, premium rentals, and mouth-watering Nigerian cuisine, we make every host shine and every guest feel cherished.
              </p>
              
              {/* Regional slang element - 15% intensity rule */}
              <div className="mt-8 border-l-2 border-[#D4AF37] pl-4 py-1 italic text-white/70">
                A touch of pure Osun elegance for your guests. Sharp delivery, nationwide.
              </div>
            </div>

            <div className={`md:col-span-5 flex flex-col gap-6 transition-all duration-1000 delay-300 ${
              revealAbout.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
            }`}>
              {[
                { number: "150+", label: "Flawless Events Served", desc: "Weddings, retreats & functions", icon: Award },
                { number: "300+", label: "Happy Clients", desc: "Highly rated in Osun & beyond", icon: Users },
                { number: "100%", label: "Reliability Rate", desc: "Flawless timeliness and delivery", icon: ShieldCheck }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/5 rounded-3xl p-6 border border-white/10 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#B85A38]/20 flex items-center justify-center text-[#D4AF37] shrink-0 border border-[#D4AF37]/20">
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-3xl font-black text-white">{stat.number}</h3>
                    <p className="text-[#D4AF37] text-xs font-mono uppercase tracking-widest mt-1">{stat.label}</p>
                    <p className="text-white/40 text-xs mt-1">{stat.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION: T-MASONRY (Masonry Column Layout for Elegant Vibe) */}
      <section 
        ref={revealTestimonials.ref} 
        className="py-28 px-6 bg-[#0B0503]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-black text-white">Loved By Our Clients</h2>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {[
              {
                name: "Mrs. Sade Adebayo",
                text: "Osuntemmy Kitchen made my daughter's wedding absolutely magical. The Jollof was legendary and the rental setup was flawless!",
                role: "Bride's Mother"
              },
              {
                name: "Dr. Kunle Olasope",
                text: "Extremely professional catering and styling. The team handled our corporate retreat beautifully, keeping to time and standards.",
                role: "Executive Director"
              },
              {
                name: "Funmi Alao",
                text: "The absolute best catering service in Osogbo. Delicious food, impeccable presentation, and incredibly polite servers.",
                role: "Event Coordinator"
              }
            ].map((t, i) => (
              <div 
                key={i} 
                className={`break-inside-avoid bg-gradient-to-br from-[#1A0C08] to-[#0B0503] p-8 rounded-3xl border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-500 relative group transition-all duration-700 ${
                  revealTestimonials.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <p className="text-white/80 text-lg leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center justify-between border-t border-white/10 pt-5 mt-6">
                  <div>
                    <p className="font-heading font-bold text-[#D4AF37] text-lg">{t.name}</p>
                    <p className="text-white/40 text-xs mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION: C3 (Minimal Centered Pattern) */}
      <section 
        id="contact" 
        ref={revealContact.ref} 
        className="py-28 px-6 bg-[#FAF6F0]"
      >
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[#B85A38] font-mono text-xs tracking-[0.4em] uppercase mb-4 opacity-75">CONTACT US</p>
          <h2 className="font-heading text-4xl sm:text-5xl font-black text-[#B85A38] mb-4">Let&apos;s Bring Your Event to Life</h2>
          <p className="text-[#B85A38]/70 mb-12 text-lg">
            Ready to craft premium experiences? Drop us a message below and our culinary representatives will get in touch immediately.
          </p>
          
          <div className="text-left">
            {sent ? (
              <div className="flex flex-col items-center justify-center p-12 text-center bg-[#0B0503] rounded-3xl border border-[#D4AF37]/20 shadow-2xl relative overflow-hidden animate-scaleIn">
                <div className="absolute inset-0 bg-gradient-to-br from-[#B85A38]/10 to-transparent opacity-50" />
                <div className="w-20 h-20 rounded-full bg-[#B85A38]/20 flex items-center justify-center mb-6 border border-[#D4AF37]/40 relative z-10">
                  <CheckCheck size={32} className="text-[#D4AF37]" />
                </div>
                <h3 className="font-heading text-3xl font-black text-white mb-3 relative z-10">Inquiry Sent</h3>
                <p className="text-white/60 max-w-sm text-lg relative z-10">Thank you for choosing Osuntemmy Kitchen. We will review your inquiry and reach out shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 bg-[#0B0503] p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#B85A38]/10 blur-[80px] rounded-full pointer-events-none" />
                <div className="relative z-10">
                  <h3 className="font-heading text-2xl font-bold text-white mb-8">Send an Inquiry</h3>
                  <div className="space-y-4">
                    {(['name', 'email', 'phone'] as const).map(field => (
                      <div key={field} className="relative group">
                        <input
                          type={field === 'email' ? 'email' : 'text'}
                          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                          value={form[field]}
                          onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                          required={field !== 'phone'}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/40 text-sm outline-none transition-all duration-300 focus:bg-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] group-hover:border-white/20"
                        />
                      </div>
                    ))}
                    <div className="relative group">
                      <textarea 
                        rows={4} 
                        placeholder="Your message (Describe your event size, location, and dates)"
                        value={form.message}
                        onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/40 text-sm outline-none resize-none transition-all duration-300 focus:bg-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] group-hover:border-white/20"
                      />
                    </div>
                  </div>
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full mt-8 bg-[#D4AF37] text-black py-4 rounded-xl font-bold text-base hover:bg-white hover:text-black transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex justify-center items-center gap-3 group"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="animate-spin" size={20} /> Processing...
                      </span>
                    ) : (
                      <>
                        Send Message <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER: Elegant minimal with grid-based contact data */}
      <footer className="bg-[#0B0503] border-t border-white/5 text-white/50 pt-20 pb-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2 space-y-6">
            <span className="font-heading text-3xl font-bold text-white tracking-tight">
              Osuntemmy <span className="text-[#D4AF37]">Kitchen</span>
            </span>
            <p className="text-white/60 text-base max-w-sm leading-relaxed">
              Bringing Events to Life with Exquisite Flavors. Premium Nigerian catering, comprehensive event planning, and luxury rentals based in Osogbo.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://instagram.com/osuntemmykitchen_kitchen" 
                target="_blank" 
                rel="noreferrer" 
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="https://wa.me/2348156154730" 
                target="_blank" 
                rel="noreferrer" 
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-6">Quick Links</h4>
            <div className="flex flex-col gap-3">
              <a href="#hero" className="hover:text-white transition">Home</a>
              <a href="#features" className="hover:text-white transition">Services</a>
              <a href="#products" className="hover:text-white transition">Packages</a>
              <a href="#about" className="hover:text-white transition">About Us</a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-6">Location & Contact</h4>
            <div className="flex flex-col gap-4 text-sm leading-relaxed">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#D4AF37]" />
                <span>Tinumola Behind BJ Restaurant, Osogbo, Osun Nigeria</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-[#D4AF37]" />
                <span>+234 815 615 4730</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs tracking-wider uppercase text-white/40 gap-4">
          <p>&copy; {new Date().getFullYear()} Osuntemmy Kitchen. All rights reserved.</p>
          <p className="font-heading italic">Elevating traditional catering to fine-dining standards</p>
        </div>
      </footer>

    </div>
  );
}