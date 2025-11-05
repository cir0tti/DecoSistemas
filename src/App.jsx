"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import Lenis from "@studio-freight/lenis";

/* =======================
   Utilidades / Variants
======================= */
const revealVariants = {
  hiddenLeft: { opacity: 0, x: -40, filter: "blur(6px)" },
  hiddenRight: { opacity: 0, x: 40, filter: "blur(6px)" },
  hiddenDown: { opacity: 0, y: 40, filter: "blur(6px)" },
  visible: {
    opacity: 1, x: 0, y: 0, filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const glass = "bg-white/5 border border-white/10 backdrop-blur-md";

function Reveal({ children, dir = "down", delay = 0, once = false, className = "" }) {
  const hidden = dir === "left" ? "hiddenLeft" : dir === "right" ? "hiddenRight" : "hiddenDown";
  return (
    <motion.div
      className={className}
      variants={revealVariants}
      initial={hidden}
      whileInView="visible"
      viewport={{ once, amount: 0.25 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [billing, setBilling] = useState("monthly"); // <-- sin genérico
  const cursorRef = useRef(null);
  const lenisRef = useRef(null);

  // Scroll suave global
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, smoothTouch: true });
    lenisRef.current = lenis;
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  
  // Bloquear scroll al abrir menú móvil
  useEffect(() => {
    if (typeof document !== "undefined") document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  // Parallax hero
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.45]);

  // Data
const benefits = [
  { t: "Calidad superior", d: "Full HD y 4K disponibles.", i: "📺" },
  { t: "Multi-plataforma", d: "TV Box, Android, iOS, Smart TV.", i: "📱" },
  { t: "Streaming incluido", d: "Acceso a contenidos premium.", i: "🎬" },
];

const plans = [
  {
    name: "Evofuse 4K",
    price: 25000,
    features: ["+3000 canales", "Eventos HD, Deportes Premium y Mas", "Soporte WhatsApp"],
  },
  {
    name: "Fuse 4K",
    price: 25000,
    features: ["+3000 canales", "Eventos HD, Deportes Premium y Mas", "Soporte WhatsApp"],
    highlight: true,
  },
  {
    name: "Mundo",
    price: 22000,
    features: ["+3000 canales", "Deportes Premium y Mas", "Soporte WhatsApp"],
  },
];

const faqs = [
  { q: "¿Cómo se instala?", a: "Te guiamos paso a paso por WhatsApp." },
  { q: "¿Puedo cancelar?", a: "Sí, sin contratos ni permanencia." },
  { q: "¿Qué calidad ofrecen?", a: "Hasta 4K según el contenido." },
  {
    q: "¿El servicio tiene caídas o problemas de rendimiento?",
    a: "En ocasiones aisladas puede que algún canal no se vea correctamente o que el sistema presente un rendimiento más lento de lo habitual. Sin embargo, contamos con soporte técnico 24/7 para que puedas avisarnos y resolver cualquier inconveniente lo más rápido posible.",
  },
];


  return (
    <main className="bg-[#070812] text-white font-[Poppins,sans-serif] overflow-x-hidden relative">
      {/* Cursor */}
      <div
        ref={cursorRef}
        aria-hidden
        className="fixed z-[60] w-10 h-10 rounded-full pointer-events-none mix-blend-screen bg-[radial-gradient(circle_at_30%_30%,rgba(12, 12, 12, 0.8),rgba(0,191,255,.35)_55%,transparent_70%)] blur-[1px] transition-transform duration-150"
      />

{/* NAVBAR */}
<nav className="fixed inset-x-0 top-0 z-50 bg-[#080A12] border-b border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.4)]">
  <div className="mx-auto max-w-7xl px-4 sm:px-6">
    <div className="flex h-16 items-center justify-between">
      {/* LOGO */}
      <a
        href="#inicio"
        className="flex items-center gap-3 font-bold text-base sm:text-lg select-none"
      >
        <span className="relative inline-block">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF2ED1] to-[#00BFFF] block shadow-[0_0_12px_rgba(0,191,255,.4)]" />
          <span className="absolute inset-0 rounded-lg blur-md opacity-60 bg-gradient-to-br from-[#FF2ED1] to-[#00BFFF]" />
        </span>
        DecoSistemas
      </a>

      {/* LINKS DESKTOP */}
      <ul className="hidden md:flex items-center gap-8 text-sm text-white/75">
        {["Inicio", "Beneficios", "Planes", "Galería", "FAQ", "Contacto"].map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="hover:text-white transition-colors duration-200 relative group"
            >
              {item}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-[#00BFFF] to-[#FF2ED1] transition-all duration-300 group-hover:w-full" />
            </a>
          </li>
        ))}
      </ul>

      {/* BOTÓN HAMBURGUESA (se oculta cuando el menú está abierto) */}
      <button
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setMenuOpen((v) => !v)}
        className={`relative md:hidden w-11 h-11 grid place-items-center rounded-xl 
                    border border-white/10 bg-[#10121C] hover:bg-[#141827] active:scale-95
                    transition-all duration-300 shadow-[0_0_12px_rgba(0,0,0,0.3)]
                    ${menuOpen ? "opacity-0 pointer-events-none" : ""}`}
      >
        <div className="relative w-6 h-5">
          <span className={`absolute h-[2px] w-full bg-white rounded-full left-0 transition-all duration-300 ${menuOpen ? "rotate-45 top-1/2" : "top-0"}`} />
          <span className={`absolute h-[2px] w-full bg-white rounded-full left-0 transition-all duration-300 ${menuOpen ? "opacity-0" : "top-1/2 -translate-y-1/2"}`} />
          <span className={`absolute h-[2px] w-full bg-white rounded-full left-0 transition-all duration-300 ${menuOpen ? "-rotate-45 top-1/2" : "bottom-0"}`} />
        </div>
      </button>
    </div>
  </div>

  {/* OVERLAY / MENÚ MÓVIL */}
  <AnimatePresence>
    {menuOpen && (
      <motion.div
        key="mobileMenu"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="fixed inset-0 z-[60] md:hidden bg-[#070A12]"
        role="dialog"
        aria-modal="true"
      >
        {/* Botón Cerrar fijo (siempre visible, respeta safe-area) */}
        <button
          onClick={() => setMenuOpen(false)}
          aria-label="Cerrar menú"
          className="fixed w-11 h-11 grid place-items-center rounded-xl
                     border border-white/15 bg-[#10121C] text-white
                     hover:bg-[#161B2A] active:scale-95 transition
                     shadow-[0_0_12px_rgba(0,0,0,0.35)]"
          style={{
            top: "calc(env(safe-area-inset-top, 0px) + 12px)",
            right: "calc(env(safe-area-inset-right, 0px) + 12px)",
            zIndex: 70,
          }}
        >
          {/* X SVG clara */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        {/* Lista de enlaces con animación y scroll interno si hiciera falta */}
        <motion.ul
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.05, duration: 0.3, ease: "easeOut" }}
          className="pt-[82px] pb-10 h-full overflow-y-auto
                     flex flex-col items-center gap-8 text-xl font-semibold"
        >
          {["Inicio", "Beneficios", "Planes", "Galería", "FAQ", "Contacto"].map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + i * 0.06 }}
            >
              <a
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-white/90 hover:text-[#00BFFF] transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-[#00BFFF] to-[#FF2ED1] transition-all duration-300 group-hover:w-full" />
              </a>
            </motion.li>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-auto flex items-center gap-3 text-sm text-white/60"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#00BFFF] animate-pulse" />
            <span>© {new Date().getFullYear()} DecoSistemas</span>
          </motion.div>
        </motion.ul>
      </motion.div>
    )}
  </AnimatePresence>
</nav>

{/* HERO – objeto 3D transparente, fluido y sin lag */}
<section
  id="inicio"
  ref={heroRef}
  className="pt-24 sm:pt-28 md:pt-32 min-h-[90vh] grid place-items-center relative overflow-hidden"
>
  {/* Fondo suave */}
  <motion.div
    initial={{ opacity: 0, scale: 1.04 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1.0 }}
    className="absolute inset-0"
    aria-hidden
  >
    <div className="absolute -top-24 -left-20 w-[36rem] h-[36rem] rounded-full blur-[110px] opacity-35 bg-[conic-gradient(from_90deg_at_50%_50%,#00BFFF26,#FF2ED126,#00BFFF26)]" />
    <div className="absolute -bottom-24 -right-16 w-[32rem] h-[32rem] rounded-full blur-[100px] opacity-30 bg-[radial-gradient(circle_at_50%_50%,#FF2ED133,transparent_60%)]" />
  </motion.div>

  {/* Contenido principal */}
  <div className="relative z-10 max-w-5xl w-full px-4 text-center">
    {/* Título */}
    <Reveal dir="down">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4">
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#00BFFF] to-[#FF2ED1] drop-shadow-[0_0_25px_rgba(0,191,255,.35)]">
          EL FUTURO DEL ENTRETENIMIENTO
        </span>
        <span className="text-white/95 block mt-2">DECOSISTEMAS</span>
      </h1>
    </Reveal>

    {/* Subtítulo */}
    <Reveal dir="down" delay={0.1}>
      <p className="text-white/80 max-w-2xl mx-auto mb-10 text-base sm:text-lg">
        Disfruta una experiencia impecable en cualquier dispositivo con TV y streaming de alta calidad.
      </p>
    </Reveal>

    {/* Imagen/objeto flotante */}
    {(() => {
      const localHeroRef = heroRef;
      const { scrollYProgress } = useScroll({
        target: localHeroRef,
        offset: ["start start", "end start"],
      });
      const heroY = useTransform(scrollYProgress, [0, 1], [0, -120]);
      const ySmooth = useSpring(heroY, {
        stiffness: 180,
        damping: 24,
        mass: 0.6,
      });

      return (
        <motion.div
          style={{ y: ySmooth }}
          className="
            mx-auto relative
            w-[70%] sm:w-[54%] md:w-[42%] lg:w-[34%] xl:w-[30%]
            will-change-transform group
          "
        >
          {/* Glow ligero */}
          <div
            aria-hidden
            className="
              absolute -inset-6 rounded-[28px] opacity-60 blur-2xl pointer-events-none
              bg-[radial-gradient(50%_50%_at_50%_50%,rgba(0,191,255,.35)_0%,rgba(255,46,209,.28)_40%,transparent_72%)]
              transition-opacity duration-300
              group-hover:opacity-80
            "
          />

          <img
            src="/images/hero-neon.png" /* debe tener fondo transparente */
            alt="Escena futurista DecoSistemas"
            draggable={false}
            decoding="async"
            fetchpriority="high"
            className="
              block w-full h-auto select-none pointer-events-none
              [transform:translateZ(0)] will-change-transform
              transition-transform duration-200
              group-hover:scale-[1.03]
            "
          />
        </motion.div>
      );
    })()}

    {/* Flecha visual — NO funcional */}
    <motion.div
      className="mt-8 sm:mt-10 flex flex-col items-center gap-2 text-white/70 select-none"
      animate={{ y: [0, 6, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
    >
      <span className="text-xs sm:text-sm font-medium tracking-wider uppercase">
        Desliza
      </span>
      <span
        className="grid place-items-center w-10 h-10 rounded-full border border-white/20
                   bg-white/5 backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.08)]"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="opacity-90"
        >
          <path
            d="M12 5v14M12 19l-5-5M12 19l5-5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </motion.div>
  </div>
</section>


      {/* BENEFICIOS */}
      <section id="beneficios" className="py-20 sm:py-24 text-center relative">
        <Reveal dir="down" once><h2 className="text-3xl sm:text-4xl font-bold mb-10 sm:mb-14">Beneficios</h2></Reveal>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-6">
          {benefits.map((b, i) => (
            <Reveal key={b.t} dir={i % 2 === 0 ? "left" : "right"} delay={i * 0.06}>
              <motion.div className={`${glass} p-6 sm:p-8 rounded-3xl shadow-[0_0_25px_rgba(0,191,255,.2)] group relative`} whileHover={{ scale: 1.04, y: -4 }}>
                <div className="text-4xl sm:text-5xl mb-3">{b.i}</div>
                <h3 className="font-semibold text-lg mb-2">{b.t}</h3>
                <p className="text-white/70 text-sm sm:text-base">{b.d}</p>
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-300 bg-[radial-gradient(50%_60%_at_50%_0%,rgba(0,191,255,.15),transparent_70%)]" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

{/* ⚡ PLAN ÚNICO / ACCESO PREMIUM ⚡ */}
<section
  id="planes"
  className="relative py-28 sm:py-32 bg-gradient-to-b from-[#040714] via-[#0A0D1F] to-[#050510] text-center overflow-hidden"
>
  {/* ✨ FONDO ANIMADO DE LUZ Y PARTÍCULAS */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,191,255,0.15),transparent_70%)] animate-pulse"></div>
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,46,209,0.12),transparent_70%)] animate-pulse delay-700"></div>
    <div className="absolute w-[120vw] h-[120vh] top-[-10%] left-[-10%] bg-[conic-gradient(from_0deg,rgba(255,46,209,0.05),rgba(0,191,255,0.05),transparent_40%)] animate-spin-slow"></div>
  </div>

  {/* 💎 TÍTULO CENTRAL */}
  <Reveal dir="down" once>
    <h2 className="text-center text-4xl sm:text-5xl font-extrabold leading-tight text-white mb-6">
      Acceso Único y Eterno
    </h2>
    <p className="text-center text-white/70 max-w-2xl mx-auto mb-16 text-base sm:text-lg leading-relaxed px-6">
      Obtén tu sistema una sola vez y disfruta contenido sin límites, con soporte 24/7, canales en HD/4K y una tecnología optimizada para ofrecer la mejor experiencia visual posible.
    </p>
  </Reveal>

  {/* 💫 TARJETAS */}
  <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">
    {plans.map((p, i) => (
      <Reveal key={p.name} dir={i % 2 === 0 ? "left" : "right"}>
        <motion.div
          className={`relative p-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl overflow-hidden group transition-all duration-500 hover:shadow-[0_0_50px_rgba(0,191,255,0.4)] hover:-translate-y-3`}
          whileHover={{ scale: 1.05 }}
        >
          {/* 🌈 LUZ ANIMADA DE FONDO */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00BFFF]/30 via-transparent to-[#FF2ED1]/30 blur-3xl"></div>
          </div>

          <h3 className="text-3xl font-bold mb-4 text-white">{p.name}</h3>

          {/* 💰 PRECIO FORMATEADO */}
          <p className="text-5xl sm:text-6xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#00BFFF] to-[#FF2ED1] drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
            ${p.price.toLocaleString("es-CL")}
          </p>

          <ul className="space-y-3 text-white/80 text-sm sm:text-base text-left leading-relaxed">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="text-[#00BFFF] mt-0.5">✔</span>
                {f}
              </li>
            ))}
          </ul>

          {/* 🚀 BOTÓN FUNCIONAL */}
          <motion.a
            href={p.link || "#contacto"}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-10 block w-full py-3.5 sm:py-4 font-semibold rounded-xl text-white bg-gradient-to-r from-[#00BFFF] to-[#FF2ED1] hover:brightness-110 active:scale-[0.98] transition-transform duration-300 shadow-[0_0_25px_rgba(255,46,209,0.3)]"
            whileHover={{ y: -3 }}
          >
            Obtener acceso
          </motion.a>

          {/* 💫 REFLEJO ANIMADO */}
          <div className="absolute -top-1 -left-1 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00BFFF] to-transparent opacity-40 animate-glow-line"></div>
        </motion.div>
      </Reveal>
    ))}
  </div>

  {/* ✨ EFECTO LUZ INFERIOR */}
  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FF2ED1]/10 via-transparent to-transparent pointer-events-none"></div>
</section>



{/* GALERÍA • premium (tamaño tipo KRÜ) con animación de entrada/salida sin hooks */}
<section id="galería" className="py-20 sm:py-24 relative overflow-hidden">
  {/* fondo suave */}
  <div aria-hidden className="pointer-events-none absolute inset-0 opacity-50">
    <div className="absolute -top-32 -left-24 w-[38rem] h-[38rem] rounded-full blur-[120px] bg-[conic-gradient(from_90deg_at_50%_50%,#00BFFF22,#FF2ED122,#00BFFF22)]"/>
    <div className="absolute -bottom-32 -right-24 w-[36rem] h-[36rem] rounded-full blur-[120px] bg-[radial-gradient(circle_at_50%_50%,#FF2ED133,transparent_60%)]"/>
  </div>

  <Reveal dir="down" once>
    <h2 className="text-center text-3xl sm:text-4xl font-extrabold leading-tight">
      Galería
    </h2>
    <p className="text-center text-white/70 mt-2 mb-10 sm:mb-12">
      Desliza lateralmente en el móvil o usa las flechas. Toca una imagen para verla en grande.
    </p>
  </Reveal>

  {(() => {
    const items = [
      { src: "/images/streaming.jpg", title: "Películas Full HD", tag: "4K" },
      { src: "/images/deportes.jpg", title: "Deportes", tag: "Live" },
      { src: "/images/series.jpg", title: "Series", tag: "HDR" },
      { src: "/images/documentales.jpg", title: "Documentales", tag: "Dolby" },
      { src: "/images/animaciones.jpg", title: "Animación", tag: "Kids" },
    ];

    const [lightbox, setLightbox] = React.useState(null);
    const [progress, setProgress] = React.useState(0);
    const railRef = React.useRef(null);

    // progreso del scroll horizontal
    React.useEffect(() => {
      const el = railRef.current;
      if (!el) return;
      const onScroll = () => {
        const p = el.scrollLeft / (el.scrollWidth - el.clientWidth || 1);
        setProgress(Math.min(1, Math.max(0, p)));
      };
      el.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => el.removeEventListener("scroll", onScroll);
    }, []);

    const scrollByCards = (dir = 1) => {
      const el = railRef.current;
      if (!el) return;
      const step = Math.floor(el.clientWidth * 0.9);
      el.scrollBy({ left: dir * step, behavior: "smooth" });
    };

    // tilt sutil en hover
    const onMoveTilt = (e) => {
      const card = e.currentTarget;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-2px)`;
    };
    const onLeaveTilt = (e) => { e.currentTarget.style.transform = ""; };

    return (
      <>
        {/* contenedor animado */}
        <motion.div
          className="relative mx-auto max-w-[1400px] px-4 sm:px-6"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.2, once: false }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* bordes fade */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-10 sm:w-14 bg-gradient-to-r from-[#070812] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-10 sm:w-14 bg-gradient-to-l from-[#070812] to-transparent" />

          {/* rail */}
          <div
            ref={railRef}
            className="flex gap-6 sm:gap-8 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth select-none"
            style={{ WebkitOverflowScrolling: "touch", scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <style jsx>{`div::-webkit-scrollbar{display:none}`}</style>

            {items.map((it, i) => (
              <motion.figure
                key={i}
                className={`snap-center shrink-0 
                            w-[86%] xs:w-[78%] 
                            sm:w-[360px] md:w-[420px] lg:w-[480px] xl:w-[520px] 
                            h-[68vh] md:h-[520px] 
                            rounded-3xl overflow-hidden relative group
                            bg-gradient-to-br from-white/10 to-white/[0.06] border border-white/10`}
                whileHover={{ scale: 1.02 }}
                onMouseMove={onMoveTilt}
                onMouseLeave={onLeaveTilt}
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ amount: 0.2, once: false }}
                transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.05 }}
              >
                {/* marco neon animado */}
                <div className="absolute inset-0 rounded-[inherit] pointer-events-none ring-1 ring-inset ring-white/10" />
                <div
                  className="absolute -inset-px rounded-[inherit] opacity-0 group-hover:opacity-100 transition
                             bg-[conic-gradient(from_90deg_at_50%_50%,#00BFFF55,#FF2ED155,#00BFFF55)] blur-[10px]"
                  aria-hidden
                />
                <img
                  src={it.src}
                  alt={it.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  draggable={false}
                  onClick={() => setLightbox({ index: i })}
                />

                {/* capa superior */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-center justify-between">
                  <div>
                    <p className="text-lg sm:text-xl font-semibold">{it.title}</p>
                    <span className="inline-flex mt-1 px-3 py-0.5 rounded-full text-xs bg-white/10 border border-white/15">
                      {it.tag}
                    </span>
                  </div>
                  <button
                    onClick={() => setLightbox({ index: i })}
                    className="pointer-events-auto rounded-xl px-4 py-2 text-sm font-medium bg-white/15 border border-white/20 hover:bg-white/25 transition"
                  >
                    Ver
                  </button>
                </figcaption>
              </motion.figure>
            ))}
          </div>

          {/* flechas */}
          <div className="absolute inset-y-0 left-2 sm:left-3 flex items-center">
            <button
              onClick={() => scrollByCards(-1)}
              aria-label="Anterior"
              className="hidden sm:grid place-items-center w-12 h-12 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/20 backdrop-blur-md"
            >
              ‹
            </button>
          </div>
          <div className="absolute inset-y-0 right-2 sm:right-3 flex items-center">
            <button
              onClick={() => scrollByCards(1)}
              aria-label="Siguiente"
              className="hidden sm:grid place-items-center w-12 h-12 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/20 backdrop-blur-md"
            >
              ›
            </button>
          </div>

          {/* barra de progreso */}
          <div className="mt-5 sm:mt-6 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#00BFFF] to-[#FF2ED1]"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </motion.div>

        {/* LIGHTBOX */}
        <AnimatePresence>
          {lightbox && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm grid place-items-center p-4"
              onClick={() => setLightbox(null)}
              tabIndex={-1}
            >
              <div className="relative w-full max-w-6xl">
                <img
                  src={items[lightbox.index].src}
                  alt={items[lightbox.index].title}
                  className="w-full max-h-[80vh] object-contain rounded-2xl border border-white/15"
                />
                <button
                  onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
                  className="absolute top-4 right-4 px-4 py-2 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20"
                >
                  ✕ Cerrar
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  })()}
</section>






{/* BOTÓN FLOTANTE WHATSAPP */}
<a
  href="https://wa.me/56937321676?text=¡Hola! 👋 Estoy interesado en DecoSistemas y quiero más información sobre los planes disponibles."
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Chatea con DecoSistemas por WhatsApp"
  className="fixed bottom-5 right-5 md:bottom-16 md:right-6 z-[70] 
             group rounded-full p-3 sm:p-4 
             bg-[#25D366] hover:bg-[#1EBE5A] 
             shadow-[0_0_20px_rgba(37,211,102,0.4)] 
             transition-all duration-300 ease-out 
             active:scale-95"
>
  {/* LOGO SVG WHATSAPP */}
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="white"
    viewBox="0 0 24 24"
    width="28"
    height="28"
    className="sm:w-[32px] sm:h-[32px] drop-shadow-[0_0_8px_rgba(0,0,0,0.25)]"
  >
    <path d="M12 .5C5.73.5.5 5.73.5 12a11.4 11.4 0 001.55 5.76L.5 23.5l5.9-1.54A11.43 11.43 0 0012 23.5c6.27 0 11.5-5.23 11.5-11.5S18.27.5 12 .5zm0 20.88a9.36 9.36 0 01-4.77-1.31l-.34-.2-3.5.91.93-3.41-.22-.35a9.37 9.37 0 01-1.39-4.83A9.44 9.44 0 0112 2.56a9.43 9.43 0 019.44 9.44A9.43 9.43 0 0112 21.38zm5.36-6.97c-.3-.15-1.79-.88-2.07-.97s-.48-.15-.68.15-.78.97-.96 1.18-.36.22-.66.07a7.73 7.73 0 01-2.26-1.39 8.4 8.4 0 01-1.56-1.94c-.16-.28 0-.43.12-.58s.3-.36.45-.54.2-.3.3-.5a.52.52 0 000-.51c-.07-.15-.68-1.64-.93-2.24s-.5-.52-.68-.53h-.57a1.1 1.1 0 00-.78.36 3.28 3.28 0 00-1.04 2.45c0 1.44 1.04 2.83 1.18 3.03s2.06 3.14 5 4.39a16.62 16.62 0 001.65.61 4 4 0 001.83.11 3 3 0 001.97-1.37 2.41 2.41 0 00.17-1.38c-.06-.1-.26-.15-.56-.3z" />
  </svg>

  {/* TOOLTIP ANIMADO */}
  <span className="absolute right-16 bottom-2 sm:bottom-3 text-sm sm:text-base px-3 py-1.5 rounded-xl 
                   bg-white/10 border border-white/20 text-white/80 backdrop-blur-md 
                   opacity-0 group-hover:opacity-100 translate-x-3 group-hover:translate-x-0 
                   transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
    ¡Chatea con nosotros!
  </span>
</a>




      {/* FAQ */}
      <section id="faq" className="py-20 sm:py-24 text-center">
        <Reveal dir="down" once><h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-14">Preguntas frecuentes</h2></Reveal>
        <div className="max-w-3xl mx-auto space-y-4 px-4 sm:px-6">
          {faqs.map((f,i)=>(
            <Reveal key={i} dir={i%2?"left":"right"}>
              <motion.details className={`${glass} p-5 rounded-2xl text-left`}>
                <summary className="font-semibold cursor-pointer text-lg select-none">{f.q}</summary>
                <p className="mt-2 text-white/70 text-sm">{f.a}</p>
              </motion.details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="py-20 sm:py-24 bg-[#0B0E1A]">
        <Reveal dir="down" once><h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12">Contacto</h2></Reveal>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 px-4 sm:px-6">
          <Reveal dir="left">
            <form onSubmit={(e)=>{e.preventDefault(); alert("¡Mensaje enviado! Te responderemos pronto.");}} className={`${glass} rounded-3xl p-6 sm:p-8 space-y-4`}>
              <input placeholder="Nombre" required className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-xl outline-none" />
              <input type="email" placeholder="Correo" required className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-xl outline-none" />
              <textarea placeholder="Mensaje" rows={4} className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-xl outline-none" />
              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00BFFF] to-[#FF2ED1] font-semibold hover:brightness-110 transition">Enviar</button>
            </form>
          </Reveal>
          <Reveal dir="right">
            <div className={`${glass} rounded-3xl p-6 sm:p-8 text-sm text-white/80 space-y-3`}>
              <h4 className="font-semibold text-lg text-white">Soporte</h4>
              <p>📧 contacto@decosistemas.cl</p>
              <p>📞 +56 9 3732 1676</p>
              <p>📍 Valparaiso, Chile</p>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-white/60 text-sm">
        © {new Date().getFullYear()} DecoSistemas. Todos los derechos reservados.
      </footer>
    </main>
  );
}
