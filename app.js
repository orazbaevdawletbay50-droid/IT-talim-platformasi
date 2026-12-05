const translations = {
  uz: {
    navCourses:"Kurslar", navAbout:"Platforma haqida",
    eyebrow:"Kelajak ko‘nikmalari shu yerdan boshlanadi",
    heroTitle:'IT olamini <span>birgalikda</span> o‘rganamiz',
    heroText:"Dasturlashni sodda darslar, amaliy mashqlar va tushunarli qo‘llanmalar orqali o‘rganing.",
    heroButton:"Kurslarni ko‘rish", learnLabel:"O‘rganishni boshlang",
    coursesTitle:"Boshlang‘ich kurslar", coursesNote:"Yangi kurslar bosqichma-bosqich qo‘shiladi.",
    beginner:"Boshlang‘ich", htmlText:"Veb-sahifa tuzilishini yaratishni o‘rganing.",
    cssText:"Saytga rang, uslub va chiroyli ko‘rinish bering.",
    pythonText:"Dasturlash asoslari va ilk dasturlaringiz.",
    comingSoon:"Tez orada", aboutLabel:"Bizning maqsad",
    aboutTitle:"IT bilimlari hamma uchun ochiq bo‘lsin.",
    aboutText:"Platforma o‘quvchilarga video darslar, elektron materiallar va amaliy topshiriqlar orqali dasturlashni o‘rganishda yordam berish uchun yaratilmoqda.",
    footerText:"O‘rganing. Yarat­ing. Rivojlaning."
  },
  kaa: {
    navCourses:"Kurslar", navAbout:"Platforma haqqında",
    eyebrow:"Keleshek kónlikpeleri usı jerden baslanadı",
    heroTitle:'IT dúnyasın <span>birgelikte</span> úyrenemiz',
    heroText:"Programmalastırıwdı ápiwayı sabaqlar, ámeliy shınıǵıwlar hám túsinikli qollanbalar arqalı úyreniń.",
    heroButton:"Kurslardı kóriw", learnLabel:"Úyreniwdi baslań",
    coursesTitle:"Baslawısh kurslar", coursesNote:"Jańa kurslar basqıshpa-basqısh qosıladı.",
    beginner:"Baslawısh", htmlText:"Web-bettiń dúzilisin jaratıwdı úyreniń.",
    cssText:"Saytqa reń, stil hám sulıw kórinis beriń.",
    pythonText:"Programmalastırıw tiykarları hám dáslepki programmalarıńız.",
    comingSoon:"Tez arada", aboutLabel:"Maqsetimiz",
    aboutTitle:"IT bilimleri hámme ushın ashıq bolsın.",
    aboutText:"Platforma oqıwshılarǵa video sabaqlar, elektron materiallar hám ámeliy tapsırmalar arqalı programmalastırıwdı úyreniwge járdem beriw ushın jaratılmaqta.",
    footerText:"Úyreniń. Jaratıń. Rawajlanıń."
  },
  ru: {
    navCourses:"Курсы", navAbout:"О платформе",
    eyebrow:"Навыки будущего начинаются здесь",
    heroTitle:'Изучаем мир IT <span>вместе</span>',
    heroText:"Изучайте программирование с помощью простых уроков, практических заданий и понятных материалов.",
    heroButton:"Смотреть курсы", learnLabel:"Начните обучение",
    coursesTitle:"Начальные курсы", coursesNote:"Новые курсы будут добавляться постепенно.",
    beginner:"Для начинающих", htmlText:"Научитесь создавать структуру веб-страниц.",
    cssText:"Добавьте сайту цвет, стиль и привлекательный вид.",
    pythonText:"Основы программирования и ваши первые программы.",
    comingSoon:"Скоро", aboutLabel:"Наша цель",
    aboutTitle:"Знания в сфере IT должны быть доступны каждому.",
    aboutText:"Платформа создаётся, чтобы помогать учащимся изучать программирование с помощью видеоуроков, электронных материалов и практических заданий.",
    footerText:"Учитесь. Создавайте. Развивайтесь."
  }
};

function setLanguage(language) {
  const dictionary = translations[language] || translations.uz;
  document.documentElement.lang = language === "kaa" ? "kaa" : language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.innerHTML = dictionary[key];
  });
  document.querySelectorAll(".lang").forEach((button) => {
    const active = button.dataset.lang === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  try { localStorage.setItem("it-talim-language", language); } catch (_) {}
}

document.querySelectorAll(".lang").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});
document.getElementById("year").textContent = new Date().getFullYear();

let savedLanguage = "uz";
try { savedLanguage = localStorage.getItem("it-talim-language") || "uz"; } catch (_) {}
setLanguage(savedLanguage);
