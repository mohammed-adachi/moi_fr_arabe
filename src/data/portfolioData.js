const personal = {
  nameAr: "عبد الله بوزيان",
  nameFr: "Abdellah Bouziane",
  nameEn: "Abdellah Bouziane",
  firstNameAr: "عبد الله",
  firstNameFr: "Abdellah",
  titleAr: "تقني متخصص في التنمية المعلوماتية | مطور ويب",
  titleFr: "Technicien Spécialisé en Développement Informatique | Développeur Web",
  titleEn: "Technicien Spécialisé en Développement Informatique | Développeur Web",
  phone: "+212 623 179 393",
  phoneHref: "tel:+212623179393",
  whatsappHref: "https://wa.me/212623179393",
  email: "bouzianeabdullah23@gmail.com",
  emailHref: "mailto:bouzianeabdullah23@gmail.com",
  cityAr: "سيدي قاسم، المغرب",
  cityFr: "Sidi Kacem, Maroc",
  birthDateAr: "28 دجنبر 1997",
  birthDateFr: "28 décembre 1997",
};

/*
 * لإضافة مشروع جديد، أضف عنصراً إلى المصفوفة أدناه:
 * Pour ajouter un nouveau projet, ajoutez un élément au tableau ci-dessous :
 *
 * {
 *   title: "اسم المشروع",
 *   titleFr: "Nom du projet",
 *   description: "وصف مختصر للمشروع.",
 *   descriptionFr: "Brève description du projet.",
 *   features: ["ميزة أولى", "ميزة ثانية"],
 *   featuresFr: ["Première fonctionnalité", "Deuxième fonctionnalité"],
 *   technologies: ["PHP", "MySQL"],
 *   iconKey: "cart", // cart | tasks | portfolio
 *   ghLink: "",
 *   demoLink: "",
 *   isBlog: false,
 * }
 */
const projects = [
  {
    title: "تطبيق تجارة إلكترونية",
    titleFr: "Application e-commerce",
    description:
      "تصميم وتطوير متجر إلكتروني متكامل يتيح إدارة كتالوج المنتجات مع إمكانية البحث والتصفية الديناميكية.",
    descriptionFr:
      "Conception et développement d'une boutique en ligne complète permettant la gestion du catalogue de produits avec recherche et filtrage dynamiques.",
    features: [
      "تطوير نظام سلة التسوق والمصادقة الخاصة بالعملاء وتتبع الطلبات باستخدام PHP وMySQL.",
      "إنشاء واجهة مستخدم تفاعلية ومتجاوبة باستخدام HTML5 وCSS3 وJavaScript.",
      "إدارة المنتجات وعرضها بطريقة منظمة وسهلة الاستخدام.",
    ],
    featuresFr: [
      "Développement du système de panier, d'authentification des clients et de suivi des commandes avec PHP et MySQL.",
      "Création d'une interface utilisateur interactive et responsive avec HTML5, CSS3 et JavaScript.",
      "Gestion et présentation des produits de manière structurée et intuitive.",
    ],
    technologies: ["PHP", "JavaScript", "HTML5", "CSS3", "MySQL"],
    iconKey: "cart",
    ghLink: "",
    demoLink: "",
  },
  {
    title: "تطبيق ويب لإدارة المهام",
    titleFr: "Application web de gestion des tâches",
    description:
      "تطوير تطبيق ويب لإدارة المهام يتيح إنشاء المهام وإسنادها وتحديد أولوياتها وتتبع مراحل إنجازها.",
    descriptionFr:
      "Développement d'une application web de gestion des tâches permettant de créer, d'attribuer, de prioriser et de suivre l'avancement des tâches.",
    features: [
      "تصميم واجهة مستخدم ديناميكية وتفاعلية باستخدام React.js.",
      "تطوير منطق الخادم وإنشاء REST API باستخدام PHP.",
      "تصميم وإدارة قاعدة بيانات علائقية باستخدام MySQL.",
    ],
    featuresFr: [
      "Conception d'une interface utilisateur dynamique et interactive avec React.js.",
      "Développement de la logique serveur et création d'une API REST avec PHP.",
      "Conception et gestion d'une base de données relationnelle avec MySQL.",
    ],
    technologies: ["PHP", "React.js", "MySQL", "REST API"],
    iconKey: "tasks",
    ghLink: "",
    demoLink: "",
  },
  {
    title: "الموقع الشخصي لعرض الأعمال",
    titleFr: "Portfolio personnel",
    description:
      "تصميم وإنشاء موقع شخصي متجاوب لعرض المسار الأكاديمي والمهارات التقنية والمشاريع المنجزة.",
    descriptionFr:
      "Conception et réalisation d'un site web personnel responsive présentant le parcours académique, les compétences techniques et les projets réalisés.",
    features: [
      "دمج تأثيرات حركية وتفاعلية باستخدام JavaScript.",
      "تطوير واجهة مستخدم متجاوبة ومتوافقة مع مختلف الأجهزة.",
      "إنشاء نموذج اتصال وظيفي للتواصل مع الزوار.",
    ],
    featuresFr: [
      "Intégration d'animations et d'effets interactifs avec JavaScript.",
      "Développement d'une interface utilisateur responsive compatible avec tous les appareils.",
      "Création d'un formulaire de contact fonctionnel pour échanger avec les visiteurs.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    iconKey: "portfolio",
    ghLink: "",
    demoLink: "",
  },
];

export { personal, projects };
