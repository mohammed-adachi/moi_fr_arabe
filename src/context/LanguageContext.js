import React, { createContext, useContext, useState, useEffect } from "react";
import { personal } from "../data/portfolioData";

const LanguageContext = createContext(null);

const translations = {
  ar: {
    meta: {
      title: "عبد الله بوزيان | مطور ويب",
      description:
        "الموقع الشخصي لعبد الله بوزيان، تقني متخصص في التنمية المعلوماتية ومطور ويب من سيدي قاسم، المغرب.",
    },
    nav: {
      logoAlt: "شعار عبد الله بوزيان",
      brandName: personal.nameAr,
      toggleAria: "فتح القائمة",
      home: "الرئيسية",
      about: "نبذة عني",
      projects: "المشاريع",
      resume: "السيرة الذاتية",
      contact: "تواصل معي",
      switchLabel: "Français",
      switchAria: "التبديل إلى اللغة الفرنسية",
    },
    home: {
      greeting: "مرحباً!",
      iam: "أنا",
      name: personal.nameAr,
      heroImgAlt: "مطور ويب يعمل على حاسوبه",
      typeStrings: [
        "مطور ويب",
        "تقني متخصص في التنمية المعلوماتية",
        "مطور واجهات وتطبيقات ويب",
        "متعلم دائم للتقنيات الحديثة",
      ],
      contactHeading: "تواصل معي",
      contactPrefix: "يسعدني أن أتواصل معك عبر",
      contactPhone: "الهاتف",
      contactOr: "أو",
      contactEmail: "البريد الإلكتروني",
      phoneAria: "اتصل بي",
      emailAria: "أرسل بريداً إلكترونياً",
      whatsappAria: "واتساب",
      introTitleBefore: "دعني",
      introTitleAccent: "أعرّفك بنفسي",
      introP1Part1: "أنا",
      introP1Part2: "،",
      introP1Part3: "من",
      introP1Part4:
        ". أهتم بتحويل الأفكار إلى تطبيقات ويب عملية وسهلة الاستخدام، وأحرص على كتابة كود واضح وقابل للتطوير.",
      introP2:
        "أعمل على تطوير واجهات المستخدم وتجربتها، وأتابع باستمرار التقنيات الحديثة في مجال تطوير الويب.",
      introP3Start: "تشمل مجالات اهتمامي",
      introP3Accent: "تطوير تطبيقات الويب، تحسين الأداء،",
      introP3End: "والحرص على تقديم تجربة مستخدم بسيطة وفعّالة.",
      introP4Start: "أؤمن بأن",
      introP4Accent: "التعلم المستمر",
      introP4End: "والعمل الجاد هما أساس تقديم حلول رقمية ذات قيمة.",
      title: personal.titleAr,
      city: personal.cityAr,
    },
    about: {
      headingBefore: "تعرّف على",
      headingAccent: "من أنا",
      imgAlt: "تطوير الويب",
      skillsAccent: "المهارات",
      skillsAfter: "المهنية",
      cardHello: "مرحباً! أنا",
      cardFrom: "من",
      cardWorkIntro: "أعمل في مجال",
      cardWorkField: "تطوير الويب والتنمية المعلوماتية",
      cardWorkDesc: "، وأهتم ببناء تطبيقات وواجهات ويب حديثة وسهلة الاستخدام.",
      cardRolePrefix: "أحمل صفة",
      cardRoleTitle: "تقني متخصص في التنمية المعلوماتية ومطور ويب",
      cardFocusIntro:
        "أختار دائماً أن أطوّر مهاراتي وأتعلم تقنيات جديدة، وأركز في عملي على:",
      activities: [
        "تطوير تطبيقات وواجهات الويب",
        "كتاب كود نظيف وقابل للصيانة",
        "تحسين أداء المواقع وتجربة المستخدم",
      ],
      quote: "«اسعَ دائماً لبناء ما يصنع الفرق.»",
      categories: {
        frontend: "تطوير الواجهات الأمامية",
        backend: "تطوير الواجهات الخلفية",
        database: "قواعد البيانات والنمذجة",
        tools: "أدوات التطوير",
      },
    },
    projects: {
      headingBefore: "أحدث",
      headingAccent: "أعمالي",
      intro: "هنا تجد مجموعة من المشاريع التي عملت عليها.",
      emptyTitle: "أعمالي القادمة قريباً",
      emptyDesc:
        "أعمل حالياً على تجهيز نماذج من مشاريعي لعرضها في هذا القسم. يمكنك التواصل معي للاطلاع على أعمالي أو لمناقشة أي فكرة أو مشروع.",
      emptyCta: "تواصل معي",
      blogBtn: "المدونة",
      sourceBtn: "الكود المصدري",
      demoBtn: "معاينة",
    },
    resume: {
      titleBefore: "السيرة",
      titleAccent: "الذاتية",
      subtitle:
        "يمكنك الاطلاع على سيرتي الذاتية أو تحميل نسخة PDF منها مباشرة من خلال الأزرار أدناه.",
      viewBtn: "عرض السيرة الذاتية",
      downloadBtn: "تحميل السيرة الذاتية",
      fallbackPrefix: "تعذّر عرض السيرة الذاتية مباشرة. يمكنك",
      fallbackLink: "فتح ملف السيرة الذاتية",
      loading: "جارٍ تحميل السيرة الذاتية…",
      error: "تعذّر عرض السيرة الذاتية.",
    },
    contact: {
      headingBefore: "تواصل",
      headingAccent: "معي",
      intro:
        "يسعدني استقبال استفساراتكم ومقترحاتكم. لا تترددوا في التواصل عبر إحدى الوسائل التالية.",
      phone: "الهاتف",
      email: "البريد الإلكتروني",
      whatsapp: "واتساب",
      city: "المدينة",
      birthDate: "تاريخ الميلاد",
      cityValue: personal.cityAr,
      birthDateValue: personal.birthDateAr,
    },
    footer: {
      credit: `تصميم وتطوير ${personal.nameAr}`,
      copyright: (year) => `جميع الحقوق محفوظة © ${year} ${personal.nameAr}`,
      phoneAria: "اتصل بي",
      emailAria: "أرسل بريداً إلكترونياً",
      whatsappAria: "واتساب",
      locationAria: "الموقع الجغرافي",
    },
  },
  fr: {
    meta: {
      title: "Abdellah Bouziane | Développeur Web",
      description:
        "Portfolio personnel d'Abdellah Bouziane, Technicien Spécialisé en Développement Informatique et Développeur Web basé à Sidi Kacem, Maroc.",
    },
    nav: {
      logoAlt: "Logo d'Abdellah Bouziane",
      brandName: personal.nameFr,
      toggleAria: "Ouvrir le menu",
      home: "Accueil",
      about: "À propos",
      projects: "Projets",
      resume: "CV",
      contact: "Contact",
      switchLabel: "العربية",
      switchAria: "Passer en arabe",
    },
    home: {
      greeting: "Bonjour !",
      iam: "Je suis",
      name: personal.nameFr,
      heroImgAlt: "Développeur web travaillant sur son ordinateur",
      typeStrings: [
        "Développeur Web",
        "Technicien Spécialisé en Développement Informatique",
        "Développeur d'interfaces et d'applications web",
        "En apprentissage continu des technologies modernes",
      ],
      contactHeading: "Me contacter",
      contactPrefix: "Je serai ravi d'échanger avec vous par",
      contactPhone: "téléphone",
      contactOr: "ou par",
      contactEmail: "e-mail",
      phoneAria: "Appeler",
      emailAria: "Envoyer un e-mail",
      whatsappAria: "WhatsApp",
      introTitleBefore: "Laissez-moi",
      introTitleAccent: "me présenter",
      introP1Part1: "Je suis",
      introP1Part2: ",",
      introP1Part3: "originaire de",
      introP1Part4:
        ". Je m'attache à transformer les idées en applications web pratiques et intuitives, tout en veillant à écrire un code clair et évolutif.",
      introP2:
        "Je conçois et développe des interfaces utilisateur soignées et je me tiens continuellement informé des dernières technologies du développement web.",
      introP3Start: "Mes domaines d'intérêt incluent",
      introP3Accent:
        "le développement d'applications web, l'optimisation des performances,",
      introP3End:
        "ainsi que la création d'expériences utilisateur simples et efficaces.",
      introP4Start: "Je suis convaincu que",
      introP4Accent: "l'apprentissage continu",
      introP4End:
        "et le travail rigoureux sont les clés pour offrir des solutions numériques à forte valeur ajoutée.",
      title: personal.titleFr,
      city: personal.cityFr,
    },
    about: {
      headingBefore: "Découvrez",
      headingAccent: "qui je suis",
      imgAlt: "Développement web",
      skillsAccent: "Compétences",
      skillsAfter: "professionnelles",
      cardHello: "Bonjour ! Je suis",
      cardFrom: "originaire de",
      cardWorkIntro: "J'évolue dans le domaine du",
      cardWorkField: "développement web et informatique",
      cardWorkDesc:
        ", avec un intérêt particulier pour la création d'applications et d'interfaces web modernes et faciles à utiliser.",
      cardRolePrefix: "Je suis",
      cardRoleTitle:
        "Technicien Spécialisé en Développement Informatique et Développeur Web",
      cardFocusIntro:
        "Je m'efforce toujours de perfectionner mes compétences et d'apprendre de nouvelles technologies, en me concentrant sur :",
      activities: [
        "Le développement d'applications et d'interfaces web",
        "L'écriture d'un code propre et maintenable",
        "L'optimisation des performances web et de l'expérience utilisateur",
      ],
      quote: "« Cherchez toujours à construire ce qui fait la différence. »",
      categories: {
        frontend: "Développement Front-end",
        backend: "Développement Back-end",
        database: "Bases de données et modélisation",
        tools: "Outils de développement",
      },
    },
    projects: {
      headingBefore: "Mes derniers",
      headingAccent: "projets",
      intro:
        "Vous trouverez ici une sélection des projets sur lesquels j'ai travaillé.",
      emptyTitle: "Mes prochains projets arrivent bientôt",
      emptyDesc:
        "Je prépare actuellement de nouveaux projets à présenter dans cette section. N'hésitez pas à me contacter pour découvrir mes réalisations ou discuter d'une idée.",
      emptyCta: "Me contacter",
      blogBtn: "Blog",
      sourceBtn: "Code source",
      demoBtn: "Aperçu",
    },
    resume: {
      titleBefore: "Mon",
      titleAccent: "CV",
      subtitle:
        "Vous pouvez consulter mon CV en ligne ou télécharger directement sa version PDF via les boutons ci-dessous.",
      viewBtn: "Afficher le CV",
      downloadBtn: "Télécharger le CV",
      fallbackPrefix: "Impossible d'afficher le CV directement. Vous pouvez",
      fallbackLink: "ouvrir le fichier du CV",
      loading: "Chargement du CV…",
      error: "Impossible d'afficher le CV.",
    },
    contact: {
      headingBefore: "Me",
      headingAccent: "contacter",
      intro:
        "Je serai ravi de recevoir vos questions et propositions. N'hésitez pas à me contacter via l'un des moyens suivants.",
      phone: "Téléphone",
      email: "E-mail",
      whatsapp: "WhatsApp",
      city: "Ville",
      birthDate: "Date de naissance",
      cityValue: personal.cityFr,
      birthDateValue: personal.birthDateFr,
    },
    footer: {
      credit: `Conception et développement par ${personal.nameFr}`,
      copyright: (year) => `Tous droits réservés © ${year} ${personal.nameFr}`,
      phoneAria: "Appeler",
      emailAria: "Envoyer un e-mail",
      whatsappAria: "WhatsApp",
      locationAria: "Localisation",
    },
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio_lang");
      return saved === "fr" || saved === "ar" ? saved : "ar";
    } catch {
      return "ar";
    }
  });

  const isRtl = lang === "ar";
  const t = translations[lang];

  useEffect(() => {
    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    document.title = t.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", t.meta.description);
    }
  }, [lang, isRtl, t]);

  const toggleLang = () => {
    setLang((prev) => (prev === "ar" ? "fr" : "ar"));
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, isRtl, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
