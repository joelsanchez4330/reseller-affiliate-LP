import { motion, useInView, animate} from 'framer-motion';
import React, { useEffect, useState, useRef } from 'react';

const LandingPage: React.FC = () => {
  // 1. DATA FOR FEATURES
  const features = [
    {
        id: 1,
        image: "/image/features_01.png", // The TikTok Shop screenshot
        title: "TOP 1 TIKTOK SHOP",
        desc: "Bromen secara konsisten menduduki peringkat #1 dalam kategori Men's Grooming di TikTok Shop. Brand awareness yang sudah matang memudahkan Anda melakukan closing."
      },
      {
        id: 2,
        image: "/image/features_02.png", // The Lazada screenshot
        title: "LAZADA BEST SELLER",
        desc: "Terbukti sebagai produk pilihan utama di Lazada dengan rating 4.9/5. Kepercayaan konsumen yang tinggi meminimalisir hambatan saat Anda menawarkan produk."
      },
      {
        id: 3,
        image: "/image/features_03.png", // The Shopee screenshot
        title: "SHOPEE SUPER BRAND",
        desc: "Mencatatkan volume penjualan fantastis di Shopee setiap bulannya. Menjadi mitra Bromen berarti Anda menjual produk yang sudah dicari oleh jutaan pria."
      }
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  // State for two different numbers
  const [partners, setPartners] = useState(0);
  const [products, setProducts] = useState(0);

  useEffect(() => {
    if (isInView) {
      // Animate Partners Count
      animate(0, 15, {
        duration: 2,
        onUpdate: (v) => setPartners(Math.floor(v)),
      });
      // Animate Products Count (e.g., 500k+)
      animate(0, 1000000, {
        duration: 2,
        onUpdate: (v) => setProducts(Math.floor(v)),
      });
    }
  }, [isInView]);

  const row1 = [
    "/image/Brio_winner.JPG", "/image/Hero_01.JPG", "/image/Hrv_winner.JPG", "/image/Vespa_winner.JPG"
  ];
  const row2 = [
    "/image/winner_01.JPG", "/image/winner_02.JPG", "/image/winner_03.JPG", "/image/winner_04.JPG"
  ];

  return (
    <div className="w-full bg-black">
      
      {/* --- SECTION 1: HERO --- */}
      <section className="relative w-full min-h-screen bg-gradient-to-b from-[#001D4A] to-[#000000] flex items-center justify-center overflow-hidden px-6 lg:px-24 py-20 md:py-0">
  
        <div className="max-w-[1300px] w-full flex flex-col md:flex-row items-center justify-center gap-10 md:gap-12 lg:gap-24 mx-auto">
            
            {/* --- HERO IMAGE: Responsive Sizing --- */}
            <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-[40%] flex justify-center"
            >
            {/* max-w-[280px] on mobile to keep it compact, max-w-[420px] on desktop */}
            <div className="relative aspect-square w-full max-w-[280px] sm:max-w-[320px] md:max-w-[420px] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
                <img 
                src="/image/Hero_01.JPG" 
                alt="Bromen Achievement"
                className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
            </motion.div>

            {/* --- HERO CONTENT: Responsive Alignment & Sizing --- */}
            <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-[55%] flex flex-col space-y-5 md:space-y-6 text-center md:text-left"
            >

            {/* Title: Dynamic text sizes for different screens */}
            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-black text-white leading-[1.1] md:leading-[1] uppercase tracking-tighter">
                Dicari <span className="text-blue-400">affiliates</span>
                <br className="hidden md:block" />  seluruh indonesia
            </h1>

            {/* Subtext: max-width adjusted for readability on phone */}
            <p className="text-gray-400 text-sm md:text-base lg:text-lg leading-relaxed font-light max-w-[320px] sm:max-w-md mx-auto md:mx-0">
                Bergabunglah menjadi affiliates bromen, solusi skincare cowok yang dirancang khusus untuk performa maksimal.
                Dapatkan banyak hadiah dan kesempatan menarik
            </p>

            <div className="flex flex-col items-center md:items-start gap-4 mb-2">
                {/* Text Content */}
                <div className="flex flex-col gap-1 text-center md:text-left">
                    <span className="text-orange-500 font-black tracking-[0.3em] uppercase text-[9px] md:text-[11px] leading-tight">
                    Hanya 200 Affiliate Per Kota
                    </span>
                    <span className="text-gray-400 font-bold tracking-[0.5em] uppercase text-[8px] md:text-[9px] opacity-80">
                    Kuota Terbatas
                    </span>
                </div>
            </div>

            {/* CTA Buttons: Stack on very small phones, row on tablets/desktop */}
            <div className="pt-4 md:pt-6 flex flex-col sm:flex-row justify-center md:justify-start gap-3 md:gap-4">
                <a href="#join"><button className="bg-blue-600 hover:bg-white hover:text-black text-white font-black px-8 py-4 rounded-full text-[10px] uppercase tracking-widest transition-all shadow-xl active:scale-95 w-full sm:w-auto">
                Daftar Sekarang
                </button></a>
            </div>
            </motion.div>
            
        </div>
        </section>

      {/* --- SECTION 2: FEATURES --- */}
      <section className="w-full bg-[#000000] py-32 px-6 lg:px-24 border-t border-white/5">
        <div className="max-w-[1300px] mx-auto">
          
          {/* Section Header */}
          <div className="mb-24 text-center md:text-left">
            <span className="text-orange-500 font-black tracking-[0.4em] uppercase text-[10px] block mb-4">
              Why Join Us
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">
            DOMINASI PASAR BERSAMA BROMEN
            <br></br>
            <span className="text-2xl text-gray-500">EKOSISTEM BISNIS MASA DEPAN</span>
            </h2>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="flex flex-col group"
              >
                {/* Image/Icon Container */}
                <div className="relative w-30 h-30 mb-8 overflow-hidden rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-orange-500/50 transition-colors">
                  <img 
                    src={feature.image} 
                    alt={feature.title} 
                    className="w-30 h-30 object-contain group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Text Content */}
                <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed font-light text-base lg:text-lg">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="min-h-screen md:h-screen w-full bg-gradient-to-b from-black to-[#001D4A] text-white flex items-center justify-center overflow-hidden px-6 lg:px-24 py-20 md:py-0">
  
  <div className="max-w-[1300px] w-full flex flex-col justify-center">
    
    {/* Header */}
    <div className="mb-8 md:mb-12 shrink-0">
      <span className="text-orange-500 font-black tracking-[0.4em] uppercase text-[10px] block mb-3">
        Bromen Awards 2025
      </span>
      <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-tight">
        Pemenang Periode <br className="hidden md:block" /> Sebelumnya
      </h2>
      <p className="text-xl md:text-2xl text-gray-500 font-black uppercase tracking-tight mt-1">
        Pencapaian Mitra Terbaik
      </p>
    </div>

    {/* GRID LOGIC
        Mobile: Vertical Stack
        Desktop: Fixed Aspect Ratio (keeps the boxes perfectly shaped)
    */}
    <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:aspect-[16/8] lg:aspect-[16/7]">
      
      {/* 1. Main Winner (Honda HRV) */}
      <motion.div 
        className="md:col-span-2 md:row-span-2 relative aspect-[4/5] md:aspect-auto rounded-[2rem] overflow-hidden border border-white/10 group"
      >
        <img src="/image/Hrv_winner.JPG" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="HRV" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-6 md:p-10 flex flex-col justify-end">
          <span className="bg-orange-600 text-white text-[9px] md:text-[10px] font-black px-4 py-1.5 rounded-full w-fit mb-3 tracking-widest uppercase">GRAND PRIZE</span>
          <h4 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter">HONDA HRV RS WINNER</h4>
          <p className="text-gray-400 text-xs md:text-sm max-w-sm">Reward prestisius bagi Distributor Utama wilayah Jawa Timur.</p>
        </div>
      </motion.div>

      {/* 2. Top Middle (Brio) */}
      <div className="md:col-span-1 md:row-span-1 relative aspect-video md:aspect-auto rounded-[1.5rem] overflow-hidden border border-white/10">
        <img src="/image/Brio_winner.JPG" className="absolute inset-0 w-full h-full object-cover" alt="Brio" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex flex-col justify-end">
          <p className="text-gray-400 text-[10px] font-bold tracking-[0.3em] uppercase">HONDA BRIO</p>
        </div>
      </div>

      {/* 3. Top Right (Vespa) */}
      <div className="md:col-span-1 md:row-span-1 relative aspect-video md:aspect-auto rounded-[1.5rem] overflow-hidden border border-white/10">
        <img src="/image/Vespa_winner.JPG" className="absolute inset-0 w-full h-full object-cover" alt="Vespa" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex flex-col justify-end">
          <p className="text-gray-400 text-[10px] font-bold tracking-[0.3em] uppercase">Vespa Primavera</p>
        </div>
      </div>

      {/* 4. Bottom Wide (Fazzio) */}
      <div className="md:col-span-2 md:row-span-1 relative aspect-video md:aspect-auto rounded-[1.5rem] overflow-hidden border border-white/10">
        <img src="/image/Hero_01.JPG" className="absolute inset-0 w-full h-full object-cover" alt="Fazzio" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex flex-col justify-end">
          <p className="text-gray-400 text-[10px] font-bold tracking-[0.3em] uppercase">YAMAHA FAZZIO SQUAD</p>
        </div>
      </div>

    </div>
  </div>
</section>

    {/* --- SECTION 04: STATISTICS --- */}
<section 
  ref={ref} 
  // Changed h-screen to min-h-screen for mobile, added py-20 for breathing room
  className="min-h-screen md:h-screen w-full bg-gradient-to-b from-[#001D4A] to-[#000000] text-white flex items-center justify-center overflow-hidden px-6 lg:px-24 py-20 md:py-0"
>
  <div className="max-w-[1300px] w-full flex flex-col md:flex-row items-center gap-12 lg:gap-24">
    
    {/* --- LEFT SIDE: TWO STATS --- */}
    <div className="w-full md:w-1/2 flex flex-col justify-center space-y-8 md:space-y-12">
      <div className="text-center md:text-left">
        <span className="text-orange-500 font-black tracking-[0.4em] uppercase text-[10px] block mb-4">
          Angka membuktikan
        </span>
        <h3 className="text-3xl lg:text-4xl font-black uppercase tracking-tighter leading-tight">
          Kualitas dan kepercayaan pelanggan <br /> 
          <span className="text-gray-500 text-xl lg:text-2xl font-bold">menjadikan bromen dengan potensi komisi terbaik</span>
        </h3>
      </div>

      <div className="flex flex-col gap-8">
        {/* First Stat */}
        <div className="flex flex-col items-center md:items-start border-l-2 border-orange-600/30 pl-6">
          <p className="text-gray-400 font-bold uppercase text-[10px] md:text-xs tracking-widest mb-1">Komisi hingga</p>
          <div className="flex items-baseline gap-1">
            <h2 className="text-7xl lg:text-8xl font-black tracking-tighter">{partners}</h2>
            <span className="text-3xl font-black text-orange-600">%</span>
          </div>
        </div>

        {/* Second Stat */}
        <div className="flex flex-col items-center md:items-start border-l-2 border-orange-600/30 pl-6">
          <div className="flex items-baseline gap-1">
            <h2 className="text-6xl lg:text-8xl font-black tracking-tighter leading-none">{products}</h2>
            <span className="text-3xl font-black text-orange-600">++</span>
          </div>
          <p className="text-gray-400 font-bold uppercase text-[10px] md:text-xs tracking-widest mt-2">Cowok sudah pakai bromen</p>
        </div>
      </div>
    </div>

    {/* --- RIGHT SIDE: 2x2 GRID --- */}
    {/* Added 'shrink-0' and adjusted gap for mobile visibility */}
    <div className="w-full md:w-1/2 grid grid-cols-2 gap-3 md:gap-4 shrink-0 pb-10 md:pb-0">
      <motion.div whileHover={{ y: -10 }} className="aspect-square rounded-2xl overflow-hidden border border-white/10">
        <img src="/image/stats_01.png" className="w-full h-full object-cover" alt="Stock" />
      </motion.div>
      
      {/* Reduced the mt-8 on mobile to prevent extreme cropping */}
      <motion.div whileHover={{ y: -10 }} className="aspect-square rounded-2xl overflow-hidden border border-white/10 mt-4 md:mt-8">
        <img src="/image/stats_02.png" className="w-full h-full object-cover" alt="Logistics" />
      </motion.div>
      
      {/* Reduced the -mt-8 on mobile */}
      <motion.div whileHover={{ y: -10 }} className="aspect-square rounded-2xl overflow-hidden border border-white/10 -mt-4 md:-mt-8">
        <img src="/image/stats_03.png" className="w-full h-full object-cover" alt="Warehouse" />
      </motion.div>
      
      <motion.div whileHover={{ y: -10 }} className="aspect-square rounded-2xl overflow-hidden border border-white/10">
        <img src="/image/stats_04.png" className="w-full h-full object-cover" alt="Distribution" />
      </motion.div>
    </div>

  </div>
</section>

{/* Section 05 */}
    <section className="h-screen w-full bg-[#000000] flex flex-col justify-center overflow-hidden border-t border-white/5">
      
      {/* Section Header */}
      <div className="px-6 lg:px-24 mb-16 max-w-[1300px] mx-auto w-full">
        <span className="text-orange-500 font-black tracking-[0.4em] uppercase text-[10px] block mb-4">
          Winner in Frame
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">
          Ratusan partner kami <br /> <span className="text-gray-500">sudah membuktikan.</span>
        </h2>
      </div>

      {/* Row 1: Moving Left */}
      <div className="flex gap-4 mb-4 overflow-hidden select-none">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="flex gap-4 min-w-full"
        >
          {[...row1, ...row1].map((img, i) => (
            <div key={i} className="w-[300px] md:w-[450px] aspect-video shrink-0 rounded-3xl overflow-hidden border border-white/10">
              <img src={img} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Gallery" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Row 2: Moving Right */}
      <div className="flex gap-4 overflow-hidden select-none">
        <motion.div 
          animate={{ x: [-1000, 0] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="flex gap-4 min-w-full"
        >
          {[...row2, ...row2].map((img, i) => (
            <div key={i} className="w-[300px] md:w-[450px] aspect-video shrink-0 rounded-3xl overflow-hidden border border-white/10">
              <img src={img} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Gallery" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* --- SECTION 6: FINAL CTA --- */}
    <section id="join" className="h-screen w-full bg-gradient-to-t from-[#001D4A] to-[#000000] flex items-center justify-center overflow-hidden px-6">
        
        <div className="max-w-[1000px] w-full text-center relative">
          

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center space-y-10"
          >
            {/* Header */}
            <div className="space-y-4">
              <span className="text-orange-500 font-black tracking-[0.5em] uppercase text-xs">
                Siap membuktikan keunggulan program kami
              </span>
              <div className="flex flex-col items-center text-center w-full">
                {/* Text Headline */}
                <h2 className="text-5xl sm:text-7xl lg:text-[100px] font-black text-white uppercase tracking-tighter leading-none">
                    MULAI SUKSESMU <br />
                    <span className="text-gray-400">DENGAN</span>
                </h2>

                {/* Logo Container - Forced Center */}
                <div className="relative w-full max-w-[280px] sm:max-w-[350px] md:max-w-[420px] mt-4 flex justify-center items-center mx-auto">
                    <img 
                    src="/image/LOGO PUTIH.png" 
                    alt="Bromen" 
                    className="w-full h-auto object-contain block" 
                    />
                </div>
                </div>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-lg md:text-xl font-light max-w-xl mx-auto leading-relaxed">
              Segera kontak tim kami dan daftarkan dirimu.
            </p>

            {/* --- THE BRIGHT NEON CTA BUTTON --- */}
            <motion.div 
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative group pt-6"
                >
                    {/* The Core Neon Glow Layer (Blur) */}
                    <div className="absolute inset-1 bg-orange-600 rounded-full blur-[20px] opacity-70 group-hover:blur-[30px] group-hover:opacity-90 transition duration-1000 group-hover:duration-200"></div>
                    
                    {/* Secondary "Outer Spark" Glow Layer */}
                    <div className="absolute -inset-1.5 bg-orange-600 rounded-full blur-[40px] opacity-20 group-hover:opacity-60 transition duration-1000 group-hover:duration-300"></div>

                    {/* The Actual Button (On top of the glows) */}
                    <a 
                    href="https://wa.me/6285198996001?text=Halo%20Bromen!%20Saya%20siap%20bergabung%20menjadi%20reseller."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative bg-orange-600 text-white font-black px-12 md:px-20 py-5 rounded-full text-[11px] md:text-xs uppercase tracking-[0.3em] flex items-center gap-3 transition-all active:scale-95 group shadow-2xl overflow-hidden"
                    >
                    {/* Subtle text glow effect on hover */}
                    <span className="relative group-hover:text-black transition-colors duration-300">
                        Gabung Reseller Sekarang
                    </span>
                    {/* Icon with brighter glow */}
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                    
                    {/* Optional: Add a light "shimmer" effect on hover */}
                    <div className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    </a>
                </motion.div>
          </motion.div>

        </div>
      </section>

    </div>
  );
};

export default LandingPage;