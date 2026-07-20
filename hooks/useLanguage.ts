import { useApp } from "@/context/AppContext";
import en from "@/locales/en.json";
import hi from "@/locales/hi.json";

const locales = { en, hi };

export function useLanguage() {
  const { language, setLanguage } = useApp();

  const t = (keyPath: string): string => {
    const dict = locales[language] || en;
    const keys = keyPath.split(".");
    let result: any = dict;

    for (const key of keys) {
      if (result && typeof result === "object" && key in result) {
        result = result[key];
      } else {
        // Fallback to English translation key
        let fallbackResult: any = en;
        for (const fallbackKey of keys) {
          if (fallbackResult && typeof fallbackResult === "object" && fallbackKey in fallbackResult) {
            fallbackResult = fallbackResult[fallbackKey];
          } else {
            return keyPath;
          }
        }
        return typeof fallbackResult === "string" ? fallbackResult : keyPath;
      }
    }

    return typeof result === "string" ? result : keyPath;
  };

  return { t, language, setLanguage };
}
