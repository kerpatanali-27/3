"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import translationMap from "./translation-map.json";

export type Language = "tr" | "en";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "third-eye-language";
const LANGUAGE_EVENT = "third-eye-language-change";

const manualTranslations: Record<string, string> = {
  "Oynat": "Play",
  "Durdur": "Pause",
  "Ses": "Volume",
  "Oyna": "Play",
  "Ana Ekran": "Home",
  "Gizli Arşiv": "Secret Archive",
  "Kadim İzler": "Ancient Traces",
  "Karanlık Kütüphane": "Dark Library",
  "Amblemler & Figürler": "Emblems & Figures",
  "İnteraktif Amblemler": "Interactive Emblems",
  "Zihin & Göz Dinlendirme": "Mind & Eye Relaxation",
  "ÖZGÜN AFORİZMALAR": "ORIGINAL APHORISMS",
  "Dil seçimi": "Language selection",
  "Türkçe": "Turkish",
  "İngilizce": "English",
  "Ses başlatılamadı.": "The audio session could not be started.",
  "Ses durdurulamadı.": "The audio session could not be stopped.",
  "Ses bağlamı uyandırılamadı.": "The audio context could not be resumed.",
  "Kapatma hatası:": "Close error:",
  "iz": "trace",
  "AVRUPA": "EUROPE",
  "gizle": "hide",
  "için gizli arşiv notunu": "hidden archive note for",
  "Arşiv anahtarı": "Archive key",
  "Arşivde saklı son kaydı açmak için bir anahtar dene.": "Try a key to open the final record hidden in the archive.",
  "Not: Gizemli iddiaları değerlendirirken önce kaynağın tarihini, niteliğini ve doğrulanabilir kanıtını ara.": "Note: When evaluating mysterious claims, first examine the source's date, nature, and verifiable evidence.",
};

export function localize(language: Language, text: string) {
  if (language === "tr") return text;
  return manualTranslations[text]
    ?? (translationMap as Record<string, string>)[text]
    ?? text;
}

function subscribeToLanguage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANGUAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANGUAGE_EVENT, callback);
  };
}

function getLanguageSnapshot(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "en" ? "en" : "tr";
  } catch (error) {
    console.error("Dil tercihi okunamadı:", error);
    return "tr";
  }
}

function getServerLanguageSnapshot(): Language {
  return "tr";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === "tr"
      ? "Üçüncü Göz — Tarih, Semboller ve Gizli Arşiv"
      : "Third Eye — History, Symbols and the Secret Archive";
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      description.content = language === "tr"
        ? "Gizli Arşiv, Kadim İzler, Amblemler & Figürler ve Karanlık Kütüphane ile tarihin sembollerini keşfet."
        : "Explore the symbols of history through the Secret Archive, Ancient Traces, Emblems & Figures, and the Dark Library.";
    }
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event(LANGUAGE_EVENT));
    } catch (error) {
      console.error("Dil tercihi kaydedilemedi:", error);
    }
  }, []);

  const value = useMemo(() => ({ language, setLanguage }), [language, setLanguage]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
