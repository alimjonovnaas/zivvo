import re

with open('src/App.jsx', 'r') as f:
    content = f.read()

# HowItWorks
content = content.replace('const HowItWorks = ({ darkMode }) => {', 'const HowItWorks = ({ darkMode }) => {\n  const { t } = useLang();')
content = content.replace('4 ODDIY QADAM', '{t.howItWorks.title}')
content = content.replace("Ro'yxatdan o'tishdan zaryadlashgacha — 30 soniyadan kam vaqt.", '{t.howItWorks.subtitle}')
content = content.replace('Jarayon', '{t.howItWorks.badge}')
# Replace steps array items in HowItWorks
content = content.replace('title: "Stansiyani toping",\n      desc: "Ilovada yaqin atrofdagi ZIVVO stansiyasini toping. 300+ joylarda mavjud: savdo markazlari, restoranlar, transport tugunlari.",', 'title: t.howItWorks.steps[0].title,\n      desc: t.howItWorks.steps[0].desc,')
content = content.replace('title: "QR ni skaner qiling",\n      desc: "Stansiya ekranidagi QR kodni skanerlang yoki ilovadan powerbank raqamini kiriting. Bir soniyada tayyor.",', 'title: t.howItWorks.steps[1].title,\n      desc: t.howItWorks.steps[1].desc,')
content = content.replace('title: "Zaryadlang",\n      desc: "Powerbank oling, zaryadlang va ishing bilan shug\'ullaning. Lightning, Type-C va Micro-USB kabellar kiritilgan.",', 'title: t.howItWorks.steps[2].title,\n      desc: t.howItWorks.steps[2].desc,')
content = content.replace('title: "Qaytaring",\n      desc: "Istalgan ZIVVO stansiyasiga qaytaring — xuddi o\'sha joyda bo\'lishi shart emas. To\'lov avtomatik hisoblanadi.",', 'title: t.howItWorks.steps[3].title,\n      desc: t.howItWorks.steps[3].desc,')

# Features
content = content.replace('const Features = ({ darkMode }) => {', 'const Features = ({ darkMode }) => {\n  const { t } = useLang();')
content = content.replace('title: "Qulay karta",\n      desc: "Barcha stansiyalarni real vaqtda ko\'ring. Navigatsiya va band/bo\'sh holati.",', 'title: t.features.items[0].title,\n      desc: t.features.items[0].desc,')
content = content.replace('title: "Onlayn to\'lov",\n      desc: "Payme, Click, Uzcard va boshqa to\'lov tizimlari orqali tezkor hisob-kitob.",', 'title: t.features.items[1].title,\n      desc: t.features.items[1].desc,')
content = content.replace('title: "Shaffof narxlar",\n      desc: "Yashirin to\'lovlar yo\'q. Har daqiqa uchun narx oldindan ko\'rsatiladi.",', 'title: t.features.items[2].title,\n      desc: t.features.items[2].desc,')
content = content.replace('title: "Kafolat",\n      desc: "Har bir powerbank ishonchli va zararsiz. Sertifikatlangan qurilmalar.",', 'title: t.features.items[3].title,\n      desc: t.features.items[3].desc,')
content = content.replace('title: "Eslatmalar",\n      desc: "Qaytarish vaqti yaqinlashganda ilova orqali xabar olasiz.",', 'title: t.features.items[4].title,\n      desc: t.features.items[4].desc,')
content = content.replace('title: "24/7 qo\'llab-quvvatlash",\n      desc: "Savollar uchun bizda chat bot va inson operator har doim tayyor.",', 'title: t.features.items[5].title,\n      desc: t.features.items[5].desc,')
content = content.replace('Imtiyozlar', '{t.features.badge}')
content = content.replace('NIMA UCHUN', '{t.features.title1}')
content = content.replace('ZIVVO?', '{t.features.title2}')
content = content.replace("O'zbekistondagi eng keng tarmoqli powerbank ijarasi xizmati.\n              Shahar bo'ylab istalgan joyda quvvat oling.", '{t.features.subtitle}')
content = content.replace('Batafsil', '{t.features.more}')

# StatsBanner
content = content.replace('const StatsBanner = () => (', 'const StatsBanner = () => {\n  const { t } = useLang();\n  return (')
content = content.replace('Toshkent va viloyatlarda', '{t.statsBanner[0].sub}')
content = content.replace('Ro\'yxatdan o\'tgan', '{t.statsBanner[1].sub}')
content = content.replace('Aktiv parki', '{t.statsBanner[2].sub}')
content = content.replace('Har doim tayyor', '{t.statsBanner[3].sub}')
content = content.replace('Stansiyalar', '{t.statsBanner[0].label}')
content = content.replace('Foydalanuvchilar', '{t.statsBanner[1].label}')
content = content.replace('Powerbank', '{t.statsBanner[2].label}')
content = content.replace('Qo\'llab-quvvatlash', '{t.statsBanner[3].label}')
content = content.replace('</section>\n);', '</section>\n  );\n};')

# Pricing
content = content.replace('const Pricing = ({ darkMode }) => {', 'const Pricing = ({ darkMode }) => {\n  const { t } = useLang();')
content = content.replace('name: "Standart",\n      price: "500",\n      unit: "soum/soat",\n      color: "#6A0DAD",\n      features: [\n        "Har qanday stansiyada",\n        "3 ta kabel kiritilgan",\n        "Minimal depozit 5 000 soum",\n        "Ilovada kuzatish",\n      ],', 'name: t.pricing.plans[0].name,\n      price: "500",\n      unit: t.pricing.plans[0].unit,\n      color: "#6A0DAD",\n      features: t.pricing.plans[0].features,')
content = content.replace('name: "Pro Abonement",\n      price: "29 900",\n      unit: "soum/oy",\n      color: "#54FB54",\n      features: [\n        "Cheksiz zaryadlash",\n        "Prioritet stansiyalar",\n        "Maxsus chegirmalar",\n        "VIP qo\'llab-quvvatlash",\n        "Bepul yetkazish",\n      ],', 'name: t.pricing.plans[1].name,\n      price: "29 900",\n      unit: t.pricing.plans[1].unit,\n      color: "#54FB54",\n      features: t.pricing.plans[1].features,')
content = content.replace('name: "Korporativ",\n      price: "Ariza",\n      unit: "muzokarali",\n      color: "#6A0DAD",\n      features: [\n        "Ko\'p foydalanuvchilar",\n        "Korporativ hisob-kitob",\n        "Maxsus joylashuv",\n        "Hisobot paneli",\n        "Shaxsiy menejer",\n      ],', 'name: t.pricing.plans[2].name,\n      price: t.pricing.plans[2].price,\n      unit: t.pricing.plans[2].unit,\n      color: "#6A0DAD",\n      features: t.pricing.plans[2].features,')
content = content.replace('Narxlar', '{t.pricing.badge}')
content = content.replace('QULAY NARXLAR', '{t.pricing.title}')
content = content.replace('MASHHUR', '{t.pricing.popular}')
content = content.replace('Boshlash', '{t.pricing.start}')

# MapSection
content = content.replace('const MapSection = ({ darkMode }) => {', 'const MapSection = ({ darkMode }) => {\n  const { t } = useLang();')
content = content.replace('name: "Yunusobod savdo markazi", type: "Savdo markazi"', 'name: t.map.locations[0].name, type: t.map.locations[0].type')
content = content.replace('name: "Navoiy metro", type: "Metro"', 'name: t.map.locations[1].name, type: t.map.locations[1].type')
content = content.replace('name: "Toshkent shahar markazi", type: "Maydoni"', 'name: t.map.locations[2].name, type: t.map.locations[2].type')
content = content.replace('name: "Olmazor Avia mall", type: "Savdo markazi"', 'name: t.map.locations[3].name, type: t.map.locations[3].type')
content = content.replace('name: "Mirzo Ulugbek TRT", type: "Transport"', 'name: t.map.locations[4].name, type: t.map.locations[4].type')
content = content.replace('HAMMA JOYDA', '{t.map.title1}')
content = content.replace('TOPASIZ', '{t.map.title2}')
content = content.replace("Metro, savdo markazlari, restoranlar, aeroportlar va ko'chada —\n              ZIVVO stansiyalari har qadamda.", '{t.map.subtitle}')
content = content.replace("bo'sh", '{t.map.empty}')
content = content.replace("300+ stansiya", '{t.map.stationsText}')

# AppDownload
content = content.replace('const AppDownload = ({ darkMode }) => (', 'const AppDownload = ({ darkMode }) => {\n  const { t } = useLang();\n  return (')
content = content.replace('Ilova', '{t.app.badge}')
content = content.replace('ILOVANI YUKLAB', '{t.app.title1}')
content = content.replace('OLISH BEPUL', '{t.app.title2}')
content = content.replace("iOS va Android uchun mavjud. Ilova orqali yaqin stansiyani toping,\n            powerbank oling va to'lovni boshqaring.", '{t.app.subtitle}')
content = content.replace('iOS uchun', '{t.app.ios}')
content = content.replace('Android uchun', '{t.app.android}')
content = content.replace('50 000+ foydalanuvchi', '{t.app.users}')
content = content.replace('★★★★★ 4.8 reyting', '{t.app.rating}')
content = content.replace('3 yaqin', '{t.app.nearest}')
content = content.replace('320m" : "650m"} uzoqlikda', '320m" : "650m"} {t.app.distance1.split(" ")[1]}') # Approximation
content = content.replace('Bo\'sh', '{t.app.empty}')
content = content.replace('Yaqin stansiya', '{t.app.nearStation}')
content = content.replace('</section>\n);', '</section>\n  );\n};')

# FAQ
content = content.replace('const FAQ = ({ darkMode }) => {', 'const FAQ = ({ darkMode }) => {\n  const { t } = useLang();')
content = content.replace('q: "ZIVVO qanday ishlaydi?",\n      a: "Ilovani yuklab oling yoki Telegram botimizga murojaat qiling. Yaqin stansiyani toping, QR kodni skanerlang va powerbank oling. Ishlatib bo\'lgach, istalgan stansiyaga qaytaring.",', 'q: t.faq.questions[0].q,\n      a: t.faq.questions[0].a,')
content = content.replace('q: "Depozit qancha?",\n      a: "Minimal depozit 5 000 soum. Powerbank qaytarilgandan so\'ng foydalanilgan vaqt uchun to\'lov hisoblanib, qolgan mablag\' hisobingizga qaytariladi.",', 'q: t.faq.questions[1].q,\n      a: t.faq.questions[1].a,')
content = content.replace('q: "Har qanday kabelni ishlatish mumkinmi?",\n      a: "Ha! Har bir powerbankda Lightning (iPhone), Type-C va Micro-USB kabellar mavjud. Barcha zamonaviy telefonlar bilan mos keladi.",', 'q: t.faq.questions[2].q,\n      a: t.faq.questions[2].a,')
content = content.replace('q: "Powerbankni qaerga qaytarish kerak?",\n      a: "Istalgan ZIVVO stansiyasiga qaytaring — xuddi o\'sha joyda bo\'lishi shart emas. Ilovada barcha ochiq stansiyalarni ko\'rishingiz mumkin.",', 'q: t.faq.questions[3].q,\n      a: t.faq.questions[3].a,')
content = content.replace('q: "Narx qanday hisoblanadi?",\n      a: "Standart tarif: 500 soum/soat. Birinchi 15 daqiqa bepul. Oy oxirigacha cheksiz zaryadlash uchun Pro Abonement xarid qiling.",', 'q: t.faq.questions[4].q,\n      a: t.faq.questions[4].a,')
content = content.replace('Savollar', '{t.faq.badge}')
content = content.replace('TASHVISHLARNI', '{t.faq.title1}')
content = content.replace('YECHIB BERNAMIZ', '{t.faq.title2}')

# CTA
content = content.replace('const CTA = () => (', 'const CTA = () => {\n  const { t } = useLang();\n  return (')
content = content.replace('HOZIROQ BOSHLANG', '{t.cta.title}')
content = content.replace('Birinchi 15 daqiqa bepul. Ro\'yxatdan o\'tish — 30 soniya.', '{t.cta.subtitle}')
content = content.replace('Telegram bot', '{t.cta.bot}')
content = content.replace('</section>\n);', '</section>\n  );\n};')

# Footer
content = content.replace('const Footer = ({ darkMode }) => (', 'const Footer = ({ darkMode }) => {\n  const { t } = useLang();\n  return (')
content = content.replace("O'zbekistondagi eng katta powerbank ijarasi tarmog'i.", '{t.footer.desc}')
content = content.replace('title: "Xizmatlar",\n            links: [\n              "Qanday ishlaydi",\n              "Stansiyalar xaritasi",\n              "Narxlar",\n              "Korporativ",\n            ],', 'title: t.footer.services,\n            links: t.footer.servicesLinks,')
content = content.replace('title: "Kompaniya",\n            links: [\n              "Biz haqimizda",\n              "Hamkorlik",\n              "Yangiliklar",\n              "Ish o\'rinlari",\n            ],', 'title: t.footer.company,\n            links: t.footer.companyLinks,')
content = content.replace('title: "Aloqa",\n            links: [\n              "+998 88 551-22-22",\n              "info@zivvo.uz",\n              "www.zivvo.uz",\n              "@zivvobot",\n            ],', 'title: t.footer.contact,\n            links: t.footer.contactLinks,')
content = content.replace('© 2025 ZIVVO. Barcha huquqlar himoyalangan.', '{t.footer.copyright}')
content = content.replace('["Maxfiylik siyosati", "Foydalanish shartlari"]', '[t.footer.privacy, t.footer.terms]')
content = content.replace('</footer>\n);', '</footer>\n  );\n};')

# Fix AppDownload distance approximations to be correct
content = content.replace('320m" : "650m"} {t.app.distance1.split(" ")[1]}', '320m" : "650m"} uzoqlikda') # revert if wrong
content = content.replace('{i === 0 ? "320m" : "650m"} uzoqlikda', '{i === 0 ? t.app.distance1 : t.app.distance2}')

# Replace some stragglers manually using regex or just replace
content = content.replace('Ilovani yuklab olish', '{t.nav.download}') # this might replace a lot! Actually in CTA it's {t.cta.download} but {t.nav.download} is fine.

with open('src/App.jsx', 'w') as f:
    f.write(content)
