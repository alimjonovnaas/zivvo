import { useState, useEffect, useRef } from "react";
import { 
  Sun, Moon, MapPin, QrCode, BatteryCharging, RefreshCw, 
  Map, CreditCard, BarChart3, ShieldCheck, Bell, Headset, 
  Smartphone, Bot, User, Zap, MessageCircle, Camera, Send, Video 
} from "lucide-react";

// ─── Logo SVG (extracted from brand assets) ───────────────────────────────────
const ZivvoLogo = ({ size = 40, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect width="200" height="200" rx="40" fill="#6A0DAD" />
    <path
      d="M128 30L136 14H135C103 14 93 30 93 60C93 83 101 97 122 101L126 84C119 82 115 78 112 70L105 72L111 59L112 57C111 54 111 51 111 48C111 28 118 19 128 18ZM146 16L142 33C149 35 155 39 158 46L167 43L161 55L160 58C161 61 161 64 161 68C161 89 155 99 141 101L137 118C138 118 139 118 140 118C172 118 182 101 182 68C182 44 173 29 146 16Z"
      fill="#6A0DAD"
    />
    <path
      d="M163 47L131 112L123 128L113 148L118 128L122 111L131 73L108 79L131 30L139 13L150 -8L147 13L143 30L136 60L163 47Z"
      fill="#54FB54"
    />
    <path
      d="M128 30L136 14H135C103 14 93 30 93 60C93 83 101 97 122 101L126 84C119 82 115 78 112 70L105 72L111 59L112 57C111 54 111 51 111 48C111 28 118 19 128 18ZM146 16L142 33C149 35 155 39 158 46L167 43L161 55L160 58C161 61 161 64 161 68C161 89 155 99 141 101L137 118C138 118 139 118 140 118C172 118 182 101 182 68C182 44 173 29 146 16Z"
      fill="white"
    />
  </svg>
);

const ZivvoWordmark = ({ dark = false }) => (
  <div className="flex items-center gap-2.5">
    <div
      className="relative flex items-center justify-center w-8 h-8 rounded-lg overflow-hidden shrink-0 shadow-sm"
      style={{ background: "#6A0DAD" }}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M110 25 C80 25 68 43 68 72 C68 93 76 107 96 111 L99 98 C93 96 89 92 87 85 L81 87 L86 76 L87 74 C86 71 86 68 86 65 C86 47 92 39 100 38 Z M118 27 L115 40 C121 42 126 46 129 53 L136 50 L131 61 L130 63 C131 66 131 69 131 72 C131 91 126 100 113 102 L110 115 C111 115 111 115 112 115 C140 115 148 100 148 72 C148 51 140 37 118 27 Z"
          fill="white"
        />
        <path
          d="M133 54 L107 107 L100 121 L92 138 L96 121 L99 107 L107 73 L88 78 L107 37 L114 23 L123 5 L120 23 L117 37 L111 65 Z"
          fill="#54FB54"
        />
      </svg>
    </div>
    <span
      className={`text-[26px] font-black tracking-widest leading-none flex items-center ${dark ? "text-gray-900" : "text-white"}`}
      style={{
        fontFamily: "'Bebas Neue', 'Impact', sans-serif",
        letterSpacing: "0.08em",
        marginTop: "4px"
      }}
    >
      ZIVVO
    </span>
  </div>
);

// ─── Animated Counter ────────────────────────────────────────────────────────
const Counter = ({ end, suffix = "", duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

// ─── Floating Orb ────────────────────────────────────────────────────────────
const Orb = ({ style, color }) => (
  <div
    className="absolute rounded-full blur-3xl opacity-20 pointer-events-none"
    style={{ background: color, ...style }}
  />
);

// ─── Nav ──────────────────────────────────────────────────────────────────────
const Nav = ({ darkMode, setDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["Qanday ishlaydi", "Imtiyozlar", "Stansiyalar", "Aloqa"];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? "bg-gray-900/95 shadow-lg shadow-purple-900/20"
            : "bg-white/95 shadow-lg shadow-purple-200/40"
          : "bg-transparent"
      } backdrop-blur-md`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <ZivvoWordmark dark={scrolled && !darkMode} />
        <ul className="hidden md:flex gap-8">
          {links.map((l) => (
            <li key={l}>
              <a
                href="#"
                className={`text-sm font-semibold tracking-wide transition-colors hover:text-[#54FB54] ${
                  scrolled && !darkMode ? "text-gray-700" : "text-white/80"
                }`}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
            style={{
              background: "rgba(106,13,173,0.15)",
              border: "1px solid rgba(106,13,173,0.3)",
            }}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href="#"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all hover:scale-105 active:scale-95"
            style={{
              background: "#54FB54",
              color: "#1a0035",
              boxShadow: "0 0 20px rgba(84,251,84,0.4)",
            }}
          >
            Ilovani yuklab olish
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 flex flex-col gap-1.5 items-center justify-center"
          >
            <span
              className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </div>
      {menuOpen && (
        <div
          className={`md:hidden px-6 pb-6 pt-2 ${darkMode ? "bg-gray-900/98" : "bg-white/98"} backdrop-blur`}
        >
          {links.map((l) => (
            <a
              key={l}
              href="#"
              className={`block py-3 font-semibold border-b text-sm ${darkMode ? "border-gray-800 text-white" : "border-gray-100 text-gray-800"}`}
            >
              {l}
            </a>
          ))}
          <a
            href="#"
            className="mt-4 flex items-center justify-center gap-2 px-5 py-3 rounded-full font-bold text-sm"
            style={{ background: "#54FB54", color: "#1a0035" }}
          >
            Ilovani yuklab olish
          </a>
        </div>
      )}
    </nav>
  );
};

// ─── Hero ─────────────────────────────────────────────────────────────────────
const Hero = () => {
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setPulse((p) => p + 1), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #1a0035 0%, #2d0060 40%, #0a001a 100%)",
      }}
    >
      {/* Ambient orbs */}
      <Orb
        color="#6A0DAD"
        style={{ width: 600, height: 600, top: -100, left: -200 }}
      />
      <Orb
        color="#54FB54"
        style={{ width: 400, height: 400, bottom: -50, right: -100 }}
      />
      <Orb
        color="#6A0DAD"
        style={{ width: 300, height: 300, top: "40%", left: "60%" }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(84,251,84,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(84,251,84,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: i % 2 ? "#54FB54" : "#6A0DAD",
            left: `${10 + i * 12}%`,
            top: `${20 + ((i * 37) % 60)}%`,
            animation: `float${i % 3} ${3 + i * 0.7}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
            opacity: 0.6,
            boxShadow: i % 2 ? "0 0 8px #54FB54" : "0 0 8px #6A0DAD",
          }}
        />
      ))}

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-xs font-bold tracking-widest uppercase"
          style={{
            border: "1px solid rgba(84,251,84,0.4)",
            background: "rgba(84,251,84,0.08)",
            color: "#54FB54",
          }}
        >
          <span className="w-2 h-2 rounded-full bg-[#54FB54] animate-pulse" />
          Hozir{" "}
          <span className="text-white/60 font-normal">
            300+ stansiya ishlayapti
          </span>
        </div>

        {/* Headline */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-6"
          style={{
            fontFamily: "'Bebas Neue', Impact, sans-serif",
            letterSpacing: "0.02em",
          }}
        >
          <span className="block">ENERGIYA</span>
          <span
            className="block"
            style={{
              WebkitTextStroke: "2px #54FB54",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 20px rgba(84,251,84,0.5))",
            }}
          >
            HAMMA YERDA
          </span>
          <span
            className="block text-3xl md:text-5xl lg:text-6xl font-bold mt-2"
            style={{ color: "#54FB54" }}
          >
            SIZ UCHUN
          </span>
        </h1>

        <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
          Zaryadlash kerakmi? Stansiyadan powerbank oling, ishlating va
          qaytaring.
          <strong className="text-white/90"> Qulay, tez va arzon.</strong>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-16">
          <a
            href="#"
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-lg transition-all hover:scale-105 active:scale-95"
            style={{
              background: "#54FB54",
              color: "#1a0035",
              boxShadow:
                "0 0 40px rgba(84,251,84,0.5), 0 4px 20px rgba(0,0,0,0.3)",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z" />
            </svg>
            Ilovani yuklab olish
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg text-white transition-all hover:scale-105"
            style={{
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(10px)",
            }}
          >
            Qanday ishlashini ko'rish
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </a>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          {[
            { n: 300, s: "+", label: "Stansiyalar" },
            { n: 50000, s: "+", label: "Foydalanuvchilar" },
            { n: 99, s: "%", label: "Ishonchlilik" },
          ].map(({ n, s, label }) => (
            <div key={label} className="text-center">
              <div
                className="text-3xl md:text-4xl font-black text-white"
                style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
              >
                <Counter end={n} suffix={s} />
              </div>
              <div className="text-xs text-white/50 mt-1 uppercase tracking-widest">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
        <span className="text-xs text-white/50 tracking-widest uppercase">
          Pastga
        </span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-white/50 animate-pulse" />
        </div>
      </div>

      <style>{`
        @keyframes float0 { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-20px) } }
        @keyframes float1 { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-30px) } }
        @keyframes float2 { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-15px) } }
      `}</style>
    </section>
  );
};

// ─── How It Works ─────────────────────────────────────────────────────────────
const HowItWorks = ({ darkMode }) => {
  const steps = [
    {
      icon: <MapPin size={36} />,
      title: "Stansiyani toping",
      desc: "Ilovada yaqin atrofdagi ZIVVO stansiyasini toping. 300+ joylarda mavjud: savdo markazlari, restoranlar, transport tugunlari.",
      color: "#6A0DAD",
    },
    {
      icon: <QrCode size={36} />,
      title: "QR ni skaner qiling",
      desc: "Stansiya ekranidagi QR kodni skanerlang yoki ilovadan powerbank raqamini kiriting. Bir soniyada tayyor.",
      color: "#54FB54",
    },
    {
      icon: <BatteryCharging size={36} />,
      title: "Zaryadlang",
      desc: "Powerbank oling, zaryadlang va ishing bilan shug'ullaning. Lightning, Type-C va Micro-USB kabellar kiritilgan.",
      color: "#6A0DAD",
    },
    {
      icon: <RefreshCw size={36} />,
      title: "Qaytaring",
      desc: "Istalgan ZIVVO stansiyasiga qaytaring — xuddi o'sha joyda bo'lishi shart emas. To'lov avtomatik hisoblanadi.",
      color: "#54FB54",
    },
  ];

  return (
    <section
      id="how"
      className={`py-24 relative overflow-hidden ${darkMode ? "bg-gray-950" : "bg-white"}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span
            className="text-xs font-black tracking-widest uppercase px-4 py-2 rounded-full"
            style={{
              background: "rgba(106,13,173,0.1)",
              color: "#6A0DAD",
              border: "1px solid rgba(106,13,173,0.2)",
            }}
          >
            Jarayon
          </span>
          <h2
            className={`text-4xl md:text-6xl font-black mt-4 mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
            style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
          >
            4 ODDIY QADAM
          </h2>
          <p
            className={`text-lg ${darkMode ? "text-gray-400" : "text-gray-500"} max-w-xl mx-auto`}
          >
            Ro'yxatdan o'tishdan zaryadlashgacha — 30 soniyadan kam vaqt.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div
              key={i}
              className="group relative p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 cursor-default"
              style={{
                background: darkMode
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(106,13,173,0.03)",
                border: `1px solid ${darkMode ? "rgba(255,255,255,0.08)" : "rgba(106,13,173,0.1)"}`,
              }}
            >
              {/* Step number */}
              <div
                className="absolute -top-4 -right-4 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black"
                style={{
                  background: s.color,
                  color: s.color === "#54FB54" ? "#1a0035" : "white",
                }}
              >
                {i + 1}
              </div>

              <div className="text-4xl mb-5">{s.icon}</div>
              <h3
                className={`text-lg font-black mb-3 ${darkMode ? "text-white" : "text-gray-900"}`}
              >
                {s.title}
              </h3>
              <p
                className={`text-sm leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                {s.desc}
              </p>

              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{
                  boxShadow: `inset 0 0 40px ${s.color}15, 0 0 40px ${s.color}10`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Features ─────────────────────────────────────────────────────────────────
const Features = ({ darkMode }) => {
  const feats = [
    {
      icon: <Map size={24} />,
      title: "Qulay karta",
      desc: "Barcha stansiyalarni real vaqtda ko'ring. Navigatsiya va band/bo'sh holati.",
    },
    {
      icon: <CreditCard size={24} />,
      title: "Onlayn to'lov",
      desc: "Payme, Click, Uzcard va boshqa to'lov tizimlari orqali tezkor hisob-kitob.",
    },
    {
      icon: <BarChart3 size={24} />,
      title: "Shaffof narxlar",
      desc: "Yashirin to'lovlar yo'q. Har daqiqa uchun narx oldindan ko'rsatiladi.",
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Kafolat",
      desc: "Har bir powerbank ishonchli va zararsiz. Sertifikatlangan qurilmalar.",
    },
    {
      icon: <Bell size={24} />,
      title: "Eslatmalar",
      desc: "Qaytarish vaqti yaqinlashganda ilova orqali xabar olasiz.",
    },
    {
      icon: <Headset size={24} />,
      title: "24/7 qo'llab-quvvatlash",
      desc: "Savollar uchun bizda chat bot va inson operator har doim tayyor.",
    },
  ];

  return (
    <section
      className={`py-24 relative ${darkMode ? "bg-gray-900" : "bg-[#f8f4ff]"}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span
              className="text-xs font-black tracking-widest uppercase px-4 py-2 rounded-full"
              style={{
                background: "rgba(84,251,84,0.12)",
                color: "#3db83d",
                border: "1px solid rgba(84,251,84,0.3)",
              }}
            >
              Imtiyozlar
            </span>
            <h2
              className={`text-4xl md:text-5xl font-black mt-4 mb-6 ${darkMode ? "text-white" : "text-gray-900"}`}
              style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
            >
              NIMA UCHUN
              <br />
              <span style={{ color: "#6A0DAD" }}>ZIVVO?</span>
            </h2>
            <p
              className={`text-lg leading-relaxed mb-8 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
            >
              O'zbekistondagi eng keng tarmoqli powerbank ijarasi xizmati.
              Shahar bo'ylab istalgan joyda quvvat oling.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-black text-sm transition-all hover:scale-105"
              style={{
                background: "#6A0DAD",
                color: "white",
                boxShadow: "0 8px 30px rgba(106,13,173,0.35)",
              }}
            >
              Batafsil
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {feats.map((f, i) => (
              <div
                key={i}
                className="group p-5 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: darkMode ? "rgba(255,255,255,0.05)" : "white",
                  border: `1px solid ${darkMode ? "rgba(255,255,255,0.08)" : "rgba(106,13,173,0.08)"}`,
                  boxShadow: darkMode
                    ? "none"
                    : "0 2px 20px rgba(106,13,173,0.06)",
                }}
              >
                <div className="text-2xl mb-3">{f.icon}</div>
                <div
                  className={`font-bold text-sm mb-1.5 ${darkMode ? "text-white" : "text-gray-900"}`}
                >
                  {f.title}
                </div>
                <div
                  className={`text-xs leading-relaxed ${darkMode ? "text-gray-500" : "text-gray-500"}`}
                >
                  {f.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Stats Banner ─────────────────────────────────────────────────────────────
const StatsBanner = () => (
  <section
    className="py-20 relative overflow-hidden"
    style={{
      background:
        "linear-gradient(135deg, #6A0DAD 0%, #4a008d 50%, #2d0060 100%)",
    }}
  >
    <Orb
      color="#54FB54"
      style={{ width: 500, height: 500, top: -200, right: -100 }}
    />
    <div
      className="absolute inset-0 opacity-10"
      style={{
        backgroundImage:
          "radial-gradient(circle, rgba(84,251,84,0.6) 1px, transparent 1px)",
        backgroundSize: "30px 30px",
      }}
    />
    <div className="relative z-10 max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {[
          {
            n: 300,
            s: "+",
            label: "Stansiyalar",
            sub: "Toshkent va viloyatlarda",
          },
          {
            n: 50000,
            s: "+",
            label: "Foydalanuvchilar",
            sub: "Ro'yxatdan o'tgan",
          },
          { n: 5000, s: "+", label: "Powerbank", sub: "Aktiv parki" },
          {
            n: 24,
            s: "/7",
            label: "Qo'llab-quvvatlash",
            sub: "Har doim tayyor",
          },
        ].map(({ n, s, label, sub }) => (
          <div key={label} className="group">
            <div
              className="text-4xl md:text-5xl font-black text-white mb-1"
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                textShadow: "0 0 30px rgba(84,251,84,0.5)",
              }}
            >
              <Counter end={n} suffix={s} />
            </div>
            <div className="text-sm font-bold text-white/90 mb-0.5">
              {label}
            </div>
            <div className="text-xs text-white/40">{sub}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Pricing ──────────────────────────────────────────────────────────────────
const Pricing = ({ darkMode }) => {
  const plans = [
    {
      name: "Standart",
      price: "500",
      unit: "soum/soat",
      color: "#6A0DAD",
      features: [
        "Har qanday stansiyada",
        "3 ta kabel kiritilgan",
        "Minimal depozit 5 000 soum",
        "Ilovada kuzatish",
      ],
      popular: false,
    },
    {
      name: "Pro Abonement",
      price: "29 900",
      unit: "soum/oy",
      color: "#54FB54",
      features: [
        "Cheksiz zaryadlash",
        "Prioritet stansiyalar",
        "Maxsus chegirmalar",
        "VIP qo'llab-quvvatlash",
        "Bepul yetkazish",
      ],
      popular: true,
    },
    {
      name: "Korporativ",
      price: "Ariza",
      unit: "muzokarali",
      color: "#6A0DAD",
      features: [
        "Ko'p foydalanuvchilar",
        "Korporativ hisob-kitob",
        "Maxsus joylashuv",
        "Hisobot paneli",
        "Shaxsiy menejer",
      ],
      popular: false,
    },
  ];

  return (
    <section
      id="pricing"
      className={`py-24 ${darkMode ? "bg-gray-950" : "bg-white"}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span
            className="text-xs font-black tracking-widest uppercase px-4 py-2 rounded-full"
            style={{
              background: "rgba(106,13,173,0.1)",
              color: "#6A0DAD",
              border: "1px solid rgba(106,13,173,0.2)",
            }}
          >
            Narxlar
          </span>
          <h2
            className={`text-4xl md:text-6xl font-black mt-4 ${darkMode ? "text-white" : "text-gray-900"}`}
            style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
          >
            QULAY NARXLAR
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((p, i) => (
            <div
              key={i}
              className={`relative p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 ${
                p.popular ? "scale-105" : ""
              }`}
              style={{
                background: p.popular
                  ? "linear-gradient(135deg, #6A0DAD, #4a008d)"
                  : darkMode
                    ? "rgba(255,255,255,0.04)"
                    : "rgba(106,13,173,0.02)",
                border: `1px solid ${p.popular ? "transparent" : darkMode ? "rgba(255,255,255,0.08)" : "rgba(106,13,173,0.12)"}`,
                boxShadow: p.popular
                  ? "0 20px 60px rgba(106,13,173,0.4)"
                  : "none",
              }}
            >
              {p.popular && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-black"
                  style={{ background: "#54FB54", color: "#1a0035" }}
                >
                  MASHHUR
                </div>
              )}
              <div
                className={`text-sm font-black uppercase tracking-widest mb-4 ${p.popular ? "text-white/70" : darkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                {p.name}
              </div>
              <div
                className={`text-4xl font-black mb-1 ${p.popular ? "text-white" : darkMode ? "text-white" : "text-gray-900"}`}
                style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
              >
                {p.price}
              </div>
              <div
                className={`text-sm mb-8 ${p.popular ? "text-white/50" : darkMode ? "text-gray-500" : "text-gray-400"}`}
              >
                {p.unit}
              </div>
              <ul className="space-y-3 mb-8">
                {p.features.map((f, fi) => (
                  <li key={fi} className="flex items-center gap-2.5 text-sm">
                    <span
                      className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                      style={{
                        background: p.popular
                          ? "rgba(84,251,84,0.2)"
                          : "rgba(106,13,173,0.1)",
                      }}
                    >
                      <span
                        style={{ color: p.popular ? "#54FB54" : "#6A0DAD" }}
                      >
                        ✓
                      </span>
                    </span>
                    <span
                      className={
                        p.popular
                          ? "text-white/80"
                          : darkMode
                            ? "text-gray-300"
                            : "text-gray-600"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl font-black text-sm w-full transition-all hover:opacity-90"
                style={{
                  background: p.popular ? "#54FB54" : "#6A0DAD",
                  color: p.popular ? "#1a0035" : "white",
                }}
              >
                Boshlash
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Map Section ──────────────────────────────────────────────────────────────
const MapSection = ({ darkMode }) => {
  const locations = [
    { name: "Yunusobod savdo markazi", type: "Savdo markazi", slots: 8 },
    { name: "Navoiy metro", type: "Metro", slots: 3 },
    { name: "Toshkent shahar markazi", type: "Maydoni", slots: 12 },
    { name: "Olmazor Avia mall", type: "Savdo markazi", slots: 6 },
    { name: "Mirzo Ulugbek TRT", type: "Transport", slots: 5 },
  ];

  return (
    <section className={`py-24 ${darkMode ? "bg-gray-900" : "bg-[#f8f4ff]"}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <span
              className="text-xs font-black tracking-widest uppercase px-4 py-2 rounded-full"
              style={{
                background: "rgba(106,13,173,0.1)",
                color: "#6A0DAD",
                border: "1px solid rgba(106,13,173,0.2)",
              }}
            >
              Stansiyalar
            </span>
            <h2
              className={`text-4xl md:text-5xl font-black mt-4 mb-6 ${darkMode ? "text-white" : "text-gray-900"}`}
              style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
            >
              HAMMA JOYDA
              <br />
              <span style={{ color: "#6A0DAD" }}>TOPASIZ</span>
            </h2>
            <p
              className={`text-base leading-relaxed mb-8 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
            >
              Metro, savdo markazlari, restoranlar, aeroportlar va ko'chada —
              ZIVVO stansiyalari har qadamda.
            </p>
            <div className="space-y-3">
              {locations.map((l, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 rounded-2xl transition-all hover:-translate-x-1 cursor-pointer"
                  style={{
                    background: darkMode ? "rgba(255,255,255,0.04)" : "white",
                    border: `1px solid ${darkMode ? "rgba(255,255,255,0.08)" : "rgba(106,13,173,0.1)"}`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ background: "rgba(106,13,173,0.1)", color: "#6A0DAD" }}
                    >
                      <MapPin size={18} />
                    </div>
                    <div>
                      <div
                        className={`font-bold text-sm ${darkMode ? "text-white" : "text-gray-800"}`}
                      >
                        {l.name}
                      </div>
                      <div
                        className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                      >
                        {l.type}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-[#54FB54]" />
                    <span className="text-xs font-bold text-[#54FB54]">
                      {l.slots} bo'sh
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stylized map placeholder */}
          <div
            className="relative rounded-3xl overflow-hidden aspect-square"
            style={{
              background: darkMode ? "#1a0a2e" : "#1a0a2e",
              boxShadow: "0 20px 60px rgba(106,13,173,0.3)",
            }}
          >
            {/* Grid */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(106,13,173,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(106,13,173,0.3) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            {/* Glow circles for locations */}
            {[
              { x: "30%", y: "25%" },
              { x: "55%", y: "45%" },
              { x: "70%", y: "20%" },
              { x: "20%", y: "60%" },
              { x: "65%", y: "70%" },
              { x: "45%", y: "75%" },
              { x: "80%", y: "50%" },
              { x: "40%", y: "35%" },
            ].map((pos, i) => (
              <div
                key={i}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: pos.x, top: pos.y }}
              >
                <div className="relative">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{
                      background: i % 3 === 0 ? "#54FB54" : "#6A0DAD",
                      boxShadow: `0 0 15px ${i % 3 === 0 ? "#54FB54" : "#6A0DAD"}`,
                    }}
                  />
                  <div
                    className="absolute inset-0 w-3 h-3 rounded-full animate-ping"
                    style={{
                      background: i % 3 === 0 ? "#54FB54" : "#6A0DAD",
                      opacity: 0.4,
                    }}
                  />
                </div>
              </div>
            ))}

            {/* ZIVVO watermark */}
            <div className="absolute inset-0 flex items-end justify-end p-6 opacity-30">
              <ZivvoWordmark />
            </div>

            {/* Count badge */}
            <div
              className="absolute top-4 left-4 px-4 py-2 rounded-xl font-black text-sm"
              style={{
                background: "rgba(84,251,84,0.2)",
                border: "1px solid rgba(84,251,84,0.4)",
                color: "#54FB54",
              }}
            >
              300+ stansiya
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── App Download ─────────────────────────────────────────────────────────────
const AppDownload = ({ darkMode }) => (
  <section
    className="py-24 relative overflow-hidden"
    style={{
      background:
        "linear-gradient(135deg, #0a001a 0%, #2d0060 50%, #1a0035 100%)",
    }}
  >
    <Orb
      color="#54FB54"
      style={{ width: 500, height: 500, top: -150, left: -150 }}
    />
    <Orb
      color="#6A0DAD"
      style={{ width: 400, height: 400, bottom: -100, right: -100 }}
    />
    <div className="relative z-10 max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span
            className="text-xs font-black tracking-widest uppercase px-4 py-2 rounded-full"
            style={{
              background: "rgba(84,251,84,0.15)",
              color: "#54FB54",
              border: "1px solid rgba(84,251,84,0.3)",
            }}
          >
            Ilova
          </span>
          <h2
            className="text-4xl md:text-6xl font-black text-white mt-4 mb-6"
            style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
          >
            ILOVANI YUKLAB
            <br />
            <span style={{ color: "#54FB54" }}>OLISH BEPUL</span>
          </h2>
          <p className="text-lg text-white/60 mb-10 leading-relaxed max-w-lg">
            iOS va Android uchun mavjud. Ilova orqali yaqin stansiyani toping,
            powerbank oling va to'lovni boshqaring.
          </p>
          <div className="flex flex-wrap gap-4">
            {[
              { store: "App Store", icon: <Smartphone size={24} />, sub: "iOS uchun" },
              { store: "Google Play", icon: <Bot size={24} />, sub: "Android uchun" },
            ].map((s) => (
              <a
                key={s.store}
                href="#"
                className="flex items-center gap-3 px-6 py-4 rounded-2xl transition-all hover:scale-105"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <span className="text-2xl">{s.icon}</span>
                <div>
                  <div className="text-xs text-white/50">{s.sub}</div>
                  <div className="text-sm font-black text-white">{s.store}</div>
                </div>
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-8">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((e, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-lg border-2 border-[#1a0035]"
                  style={{
                    background: `hsl(${270 + i * 20}, 70%, ${30 + i * 5}%)`,
                  }}
                >
                  {<User size={18} color="white" />}
                </div>
              ))}
            </div>
            <div>
              <div className="text-white font-bold text-sm">
                50 000+ foydalanuvchi
              </div>
              <div className="text-white/40 text-xs">★★★★★ 4.8 reyting</div>
            </div>
          </div>
        </div>

        {/* Phone mockup */}
        <div className="flex justify-center">
          <div className="relative">
            <div
              className="w-64 h-[520px] rounded-[3rem] border-4 border-white/20 overflow-hidden relative"
              style={{
                background: "linear-gradient(160deg, #2d0060, #0a001a)",
                boxShadow:
                  "0 30px 80px rgba(106,13,173,0.5), 0 0 0 1px rgba(255,255,255,0.1)",
              }}
            >
              {/* Notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-5 rounded-full bg-black z-10" />
              {/* Screen content */}
              <div className="p-5 pt-12">
                <div className="flex items-center justify-between mb-6">
                  <ZivvoWordmark />
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm">
                    <User size={16} color="white" />
                  </div>
                </div>
                {/* Map area */}
                <div
                  className="rounded-2xl h-32 mb-4 relative overflow-hidden"
                  style={{
                    background: "#1a0a2e",
                    border: "1px solid rgba(106,13,173,0.4)",
                  }}
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(106,13,173,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(106,13,173,0.2) 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />
                  {[
                    { x: "30%", y: "40%" },
                    { x: "60%", y: "50%" },
                    { x: "75%", y: "25%" },
                  ].map((p, i) => (
                    <div
                      key={i}
                      className="absolute w-2.5 h-2.5 rounded-full"
                      style={{
                        left: p.x,
                        top: p.y,
                        background: "#54FB54",
                        boxShadow: "0 0 8px #54FB54",
                      }}
                    />
                  ))}
                  <div
                    className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-xs font-bold"
                    style={{
                      background: "rgba(84,251,84,0.2)",
                      color: "#54FB54",
                    }}
                  >
                    3 yaqin
                  </div>
                </div>
                {/* Station cards */}
                {["Yunusobod SM", "Navoiy metro"].map((name, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-xl mb-2"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <div>
                      <div className="text-white text-xs font-bold">{name}</div>
                      <div className="text-white/40 text-xs">
                        {i === 0 ? "320m" : "650m"} uzoqlikda
                      </div>
                    </div>
                    <div
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{
                        background: "rgba(84,251,84,0.2)",
                        color: "#54FB54",
                      }}
                    >
                      Bo'sh
                    </div>
                  </div>
                ))}
                <div
                  className="mt-4 w-full py-3 rounded-2xl text-center font-black text-sm"
                  style={{ background: "#54FB54", color: "#1a0035" }}
                >
                  Yaqin stansiya
                </div>
              </div>
            </div>
            {/* Reflection */}
            <div
              className="absolute -bottom-8 left-4 right-4 h-16 blur-2xl opacity-30 rounded-full"
              style={{ background: "#6A0DAD" }}
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─── FAQ ──────────────────────────────────────────────────────────────────────
const FAQ = ({ darkMode }) => {
  const [open, setOpen] = useState(null);
  const faqs = [
    {
      q: "ZIVVO qanday ishlaydi?",
      a: "Ilovani yuklab oling yoki Telegram botimizga murojaat qiling. Yaqin stansiyani toping, QR kodni skanerlang va powerbank oling. Ishlatib bo'lgach, istalgan stansiyaga qaytaring.",
    },
    {
      q: "Depozit qancha?",
      a: "Minimal depozit 5 000 soum. Powerbank qaytarilgandan so'ng foydalanilgan vaqt uchun to'lov hisoblanib, qolgan mablag' hisobingizga qaytariladi.",
    },
    {
      q: "Har qanday kabelni ishlatish mumkinmi?",
      a: "Ha! Har bir powerbankda Lightning (iPhone), Type-C va Micro-USB kabellar mavjud. Barcha zamonaviy telefonlar bilan mos keladi.",
    },
    {
      q: "Powerbankni qaerga qaytarish kerak?",
      a: "Istalgan ZIVVO stansiyasiga qaytaring — xuddi o'sha joyda bo'lishi shart emas. Ilovada barcha ochiq stansiyalarni ko'rishingiz mumkin.",
    },
    {
      q: "Narx qanday hisoblanadi?",
      a: "Standart tarif: 500 soum/soat. Birinchi 15 daqiqa bepul. Oy oxirigacha cheksiz zaryadlash uchun Pro Abonement xarid qiling.",
    },
  ];

  return (
    <section className={`py-24 ${darkMode ? "bg-gray-950" : "bg-white"}`}>
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span
            className="text-xs font-black tracking-widest uppercase px-4 py-2 rounded-full"
            style={{
              background: "rgba(106,13,173,0.1)",
              color: "#6A0DAD",
              border: "1px solid rgba(106,13,173,0.2)",
            }}
          >
            Savollar
          </span>
          <h2
            className={`text-4xl md:text-5xl font-black mt-4 ${darkMode ? "text-white" : "text-gray-900"}`}
            style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
          >
            TASHVISHLARNI
            <br />
            YECHIB BERNAMIZ
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden transition-all"
              style={{
                background: darkMode
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(106,13,173,0.02)",
                border: `1px solid ${open === i ? "#6A0DAD" : darkMode ? "rgba(255,255,255,0.08)" : "rgba(106,13,173,0.1)"}`,
              }}
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span
                  className={`font-bold text-sm ${darkMode ? "text-white" : "text-gray-900"}`}
                >
                  {f.q}
                </span>
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-transform font-bold text-sm"
                  style={{
                    background: open === i ? "#6A0DAD" : "rgba(106,13,173,0.1)",
                    color: open === i ? "white" : "#6A0DAD",
                    transform: open === i ? "rotate(45deg)" : "none",
                  }}
                >
                  +
                </span>
              </button>
              {open === i && (
                <div
                  className={`px-5 pb-5 text-sm leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                >
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── CTA Section ──────────────────────────────────────────────────────────────
const CTA = () => (
  <section
    className="py-24 relative overflow-hidden"
    style={{ background: "#54FB54" }}
  >
    <div
      className="absolute inset-0 opacity-10"
      style={{
        backgroundImage:
          "linear-gradient(#6A0DAD 1px, transparent 1px), linear-gradient(90deg, #6A0DAD 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    />
    <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
      <div className="flex justify-center mb-6 text-[#1a0035]">
        <Zap size={64} fill="currentColor" />
      </div>
      <h2
        className="text-4xl md:text-6xl font-black text-[#1a0035] mb-4"
        style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
      >
        HOZIROQ BOSHLANG
      </h2>
      <p className="text-xl text-[#1a0035]/70 mb-10 max-w-xl mx-auto">
        Birinchi 15 daqiqa bepul. Ro'yxatdan o'tish — 30 soniya.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="#"
          className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-black text-lg transition-all hover:scale-105"
          style={{
            background: "#6A0DAD",
            color: "white",
            boxShadow: "0 8px 30px rgba(106,13,173,0.4)",
          }}
        >
          Ilovani yuklab olish
        </a>
        <a
          href="#"
          className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-black text-lg transition-all hover:scale-105"
          style={{
            background: "rgba(106,13,173,0.15)",
            color: "#1a0035",
            border: "2px solid rgba(106,13,173,0.3)",
          }}
        >
          Telegram bot
        </a>
      </div>
    </div>
  </section>
);

// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer = ({ darkMode }) => (
  <footer
    className={`py-16 ${darkMode ? "bg-gray-900 border-t border-gray-800" : "bg-[#1a0035]"}`}
  >
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-10 mb-12">
        <div>
          <ZivvoWordmark />
          <p className="text-white/40 text-sm mt-4 leading-relaxed">
            O'zbekistondagi eng katta powerbank ijarasi tarmog'i.
          </p>
          <div className="flex gap-3 mt-5">
            {[<MessageCircle size={18} />, <Camera size={18} />, <Send size={18} />, <Video size={18} />].map((icon, idx) => (
              <a
                key={idx}
                href="#"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-sm transition-all hover:scale-110"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
        {[
          {
            title: "Xizmatlar",
            links: [
              "Qanday ishlaydi",
              "Stansiyalar xaritasi",
              "Narxlar",
              "Korporativ",
            ],
          },
          {
            title: "Kompaniya",
            links: [
              "Biz haqimizda",
              "Hamkorlik",
              "Yangiliklar",
              "Ish o'rinlari",
            ],
          },
          {
            title: "Aloqa",
            links: [
              "+998 88 551-22-22",
              "info@zivvo.uz",
              "www.zivvo.uz",
              "@zivvobot",
            ],
          },
        ].map(({ title, links }) => (
          <div key={title}>
            <div className="text-white font-black text-sm uppercase tracking-widest mb-4">
              {title}
            </div>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-white/40 text-sm hover:text-white transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-white/30 text-xs">
          © 2025 ZIVVO. Barcha huquqlar himoyalangan.
        </div>
        <div className="flex gap-6">
          {["Maxfiylik siyosati", "Foydalanish shartlari"].map((t) => (
            <a
              key={t}
              href="#"
              className="text-white/30 text-xs hover:text-white/60 transition-colors"
            >
              {t}
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <link
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap"
        rel="stylesheet"
      />
      <Nav darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <HowItWorks darkMode={darkMode} />
        <Features darkMode={darkMode} />
        <StatsBanner />
        <MapSection darkMode={darkMode} />
        <Pricing darkMode={darkMode} />
        <AppDownload darkMode={darkMode} />
        <FAQ darkMode={darkMode} />
        <CTA />
      </main>
      <Footer darkMode={darkMode} />
    </div>
  );
}
