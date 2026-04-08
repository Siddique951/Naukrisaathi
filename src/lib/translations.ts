export type Language = "en" | "hinglish";

type Translations = {
  navbar: {
    subtitle: string;
    toggleAriaLabel: string;
    languageButton: string;
  };
  hero: {
    badge: string;
    heading: string;
    subtitle: string;
    primaryButton: string;
    secondaryButton: string;
  };
};

export const translations: Record<Language, Translations> = {
  en: {
    navbar: {
      subtitle: "Your job application buddy",
      toggleAriaLabel: "Switch language between English and Hinglish",
      languageButton: "English",
    },
    hero: {
      badge: "Built for Indian students",
      heading: "Job applications, simplified with NaukriSaathi",
      subtitle:
        "Track your applications, improve your resume, and get interview-ready with practical guidance made for campus-to-career journeys.",
      primaryButton: "Start your job journey",
      secondaryButton: "Explore features",
    },
  },
  hinglish: {
    navbar: {
      subtitle: "Aapka job application buddy",
      toggleAriaLabel: "Language English aur Hinglish ke beech switch karo",
      languageButton: "Hinglish",
    },
    hero: {
      badge: "Indian students ke liye banaya gaya",
      heading: "NaukriSaathi ke saath job applications ho jaayengi easy",
      subtitle:
        "Applications track karo, resume ko solid banao, aur interviews ke liye smart prep karo - bilkul waise jaise college students ko real mein help chahiye.",
      primaryButton: "Job journey start karo",
      secondaryButton: "Features dekh lo",
    },
  },
};
