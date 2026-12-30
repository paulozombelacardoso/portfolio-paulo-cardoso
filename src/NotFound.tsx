import { useEffect } from "react";
import { ArrowLeft, Mail } from "lucide-react";
import { getProfile } from "./data";
import { translations, type Lang } from "./i18n";

function stored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export default function NotFound() {
  const lang: Lang = stored("lang") === "en" ? "en" : "pt";
  const t = translations[lang].notFound;
  const profile = getProfile(lang);

  useEffect(() => {
    const theme = stored("theme") || "dark";
    const systemLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    document.documentElement.dataset.theme = theme === "system" ? (systemLight ? "light" : "dark") : theme;
    document.documentElement.lang = lang;
    document.title = `${t.title} | ${profile.name}`;
  }, [lang, t.title, profile.name]);

  return (
    <div className="nf">
      <header className="nf-top">
        <a href="/" className="logo">
          <span className="mark">&lt;P&gt;</span>
          <span>{profile.name}</span>
        </a>
      </header>

      <main className="nf-main">
        <p className="nf-code">404</p>
        <h1 className="nf-title">{t.title}</h1>
        <p className="nf-text">{t.text}</p>
        <p className="nf-path">{window.location.pathname}</p>
        <div className="hero-actions">
          <a href="/" className="btn solid">
            <ArrowLeft size={16} /> {t.home}
          </a>
          <a href={`mailto:${profile.email}`} className="btn outline">
            <Mail size={15} /> {t.contact}
          </a>
        </div>
      </main>
    </div>
  );
}
