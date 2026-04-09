export type Language = "en" | "hinglish";

type Translations = {
  navbar: {
    subtitle: string;
    toggleAriaLabel: string;
    languageButton: string;
    cvOptimizerLink: string;
  };
  hero: {
    badge: string;
    heading: string;
    subtitle: string;
    primaryButton: string;
    secondaryButton: string;
  };
  cvOptimizer: {
    title: string;
    subtitle: string;
    companyLabel: string;
    companyPlaceholder: string;
    cvLabel: string;
    cvPlaceholder: string;
    jdLabel: string;
    jdPlaceholder: string;
    submitButton: string;
    loadingButton: string;
    resultTitle: string;
    copyButton: string;
    copiedButton: string;
    errorGeneric: string;
    errorMissingFields: string;
  };
};

export const translations: Record<Language, Translations> = {
  en: {
    navbar: {
      subtitle: "Your job application buddy",
      toggleAriaLabel: "Switch language between English and Hinglish",
      languageButton: "English",
      cvOptimizerLink: "CV Optimizer",
    },
    hero: {
      badge: "Built for Indian students",
      heading: "Job applications, simplified with NaukriSaathi",
      subtitle:
        "Track your applications, improve your resume, and get interview-ready with practical guidance made for campus-to-career journeys.",
      primaryButton: "Start your job journey",
      secondaryButton: "Explore features",
    },
    cvOptimizer: {
      title: "CV Optimizer",
      subtitle:
        "Paste your current CV and the job description. We’ll tailor your CV to match the role while keeping it honest and readable.",
      companyLabel: "Company name",
      companyPlaceholder: "e.g., TCS, Infosys, Swiggy",
      cvLabel: "Your current CV",
      cvPlaceholder: "Paste your CV here…",
      jdLabel: "Job description",
      jdPlaceholder: "Paste the job description here…",
      submitButton: "Optimize my CV",
      loadingButton: "Optimizing…",
      resultTitle: "Optimized CV",
      copyButton: "Copy",
      copiedButton: "Copied",
      errorGeneric: "Something went wrong. Please try again.",
      errorMissingFields: "Please fill company name, CV, and job description.",
    },
  },
  hinglish: {
    navbar: {
      subtitle: "Aapka job application buddy",
      toggleAriaLabel: "Language English aur Hinglish ke beech switch karo",
      languageButton: "Hinglish",
      cvOptimizerLink: "CV Optimizer",
    },
    hero: {
      badge: "Indian students ke liye banaya gaya",
      heading: "NaukriSaathi ke saath job applications ho jaayengi easy",
      subtitle:
        "Applications track karo, resume ko solid banao, aur interviews ke liye smart prep karo - bilkul waise jaise college students ko real mein help chahiye.",
      primaryButton: "Job journey start karo",
      secondaryButton: "Features dekh lo",
    },
    cvOptimizer: {
      title: "CV Optimizer",
      subtitle:
        "Apna current CV aur job description paste karo. Hum CV ko role ke hisaab se tight & relevant banayenge — bina fake cheezein add kiye, bas smart wording + structure.",
      companyLabel: "Company ka naam",
      companyPlaceholder: "jaise: TCS, Infosys, Swiggy",
      cvLabel: "Aapka current CV",
      cvPlaceholder: "Yahan apna CV paste karo…",
      jdLabel: "Job description",
      jdPlaceholder: "Yahan job description paste karo…",
      submitButton: "Mera CV optimize karo",
      loadingButton: "Optimize ho raha hai…",
      resultTitle: "Optimized CV",
      copyButton: "Copy",
      copiedButton: "Copied",
      errorGeneric: "Kuch issue aa gaya. Ek baar phir try karo.",
      errorMissingFields: "Company name, CV aur job description fill/paste karo.",
    },
  },
};
