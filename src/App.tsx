import React, { useEffect, useState, FormEvent } from "react";
import {
  Github,
  Linkedin,
  Sun,
  Moon,
  Monitor,
  Menu,
  X,
  ArrowUp,
  Download,
  Eye,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  GraduationCap,
  Award,
  CheckCircle2,
  FileText,
  Globe,
  ChevronDown,
  BookOpen,
  Newspaper
} from "lucide-react";
import {
  getProfile,
  getStackCategories,
  getProjects,
  getExperiences,
  getEducationList,
  getCertificatesList,
  Project,
  Experience,
  CertificateItem
} from "./data";
import { Lang, Translations, translations } from "./i18n";
import { LeetCodeIcon, CodeforcesIcon } from "./components/Icons";
import { DetailModal } from "./components/DetailModal";
import { ProjectCard } from "./components/ProjectCard";
import { ExperienceCard } from "./components/ExperienceCard";
import { SkillGroupCard } from "./components/SkillGroupCard";
import { FeaturedProject } from "./components/FeaturedProject";
import { VideoFigure } from "./components/VideoFigure";
import { useScrollReveal } from "./hooks/useScrollReveal";
import { getTechIconUrl, getTechSlug } from "./techIcons";
import { usePortfolio } from "./usePortfolio";

/** Secções reordenáveis/ocultáveis a partir do painel admin (Configurações). */
const DEFAULT_SECTION_ORDER = ["about", "projects", "stack", "experience", "education", "courses", "publications", "contact"];
const DEFAULT_HIDDEN = new Set(["courses", "publications"]);

type Theme = "system" | "light" | "dark";

function useTheme() {
  const [t, setT] = useState<Theme>(() => {
    try {
      return (localStorage.getItem("theme") as Theme) || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      document.documentElement.dataset.theme =
        t === "dark" || (t === "system" && mq.matches) ? "dark" : "light";
    };
    apply();
    try {
      localStorage.setItem("theme", t);
    } catch {
      /* ignore */
    }
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [t]);

  return [t, setT] as const;
}

function useLanguage() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const stored = localStorage.getItem("lang") as Lang;
      if (stored === "pt" || stored === "en") return stored;
    } catch {
      /* ignore */
    }
    return "pt";
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  return [lang, setLang] as const;
}

/** Fotografias e vídeos da secção "Momentos"; as legendas estão em i18n.ts. */
const MOMENTS: {
  key: keyof Translations["education"]["moments"];
  src: string;
  video?: string;
  size?: "wide" | "xwide" | "tall";
  focus?: string;
}[] = [
  { key: "edson", src: "momentos/edson-barreto.webp", focus: "50% 24%" },
  { key: "hackathon", src: "hackton_Turismo/fts/2.jpg", size: "xwide", focus: "50% 50%" },
  { key: "diploma", src: "momentos/imel-diploma.webp" },
  { key: "coders", src: "momentos/42-coders04.webp", size: "wide" },
  { key: "diploma2", src: "momentos/imel-diploma-2.webp" },
  { key: "imel", src: "IMEL/imel-fachada.webp", size: "tall" },
  { key: "imelAlt", src: "IMEL/imel-momento.webp" },
  { key: "ceremony", src: "momentos/imel-cerimonia.mp4", video: "IMEL" },
  { key: "angotic", src: "ANGOTIC/angotic.mp4", video: "ANGOTIC" }
];

export default function App() {
  const [theme, setTheme] = useTheme();
  const [lang, setLang] = useLanguage();
  const t = translations[lang];

  // Conteúdo vindo da API pública (só conteúdo publicado); fallback estático se a API falhar.
  const portfolio = usePortfolio(lang);
  const currentProfile = portfolio?.profile ?? getProfile(lang);
  const currentStack = portfolio?.stackCategories ?? getStackCategories(lang);
  const currentProjects = portfolio?.projects ?? getProjects(lang);
  const currentExperiences = portfolio?.experiences ?? getExperiences(lang);
  const currentEducation = portfolio?.educationList ?? getEducationList(lang);
  const currentCerts = portfolio?.certificatesList ?? getCertificatesList(lang);
  const currentCourses = portfolio?.courses ?? [];
  const currentPublications = portfolio?.publications ?? [];

  const featuredProjects = currentProjects.filter((project) => project.featured);
  const otherProjects = currentProjects.filter((project) => !project.featured);
  const motionProjects = featuredProjects.filter((project) => project.videoUrl?.startsWith("motion/"));

  const sectionSettings = portfolio?.sections;
  const orderedSections = sectionSettings
    ? sectionSettings
        .slice()
        .sort((a, b) => a.order - b.order)
        .filter((section) => section.visible)
        .map((section) => section.key)
    : DEFAULT_SECTION_ORDER.filter((key) => !DEFAULT_HIDDEN.has(key));
  const isVisible = (key: string) =>
    orderedSections.includes(key) &&
    (key !== "courses" || currentCourses.length > 0) &&
    (key !== "publications" || currentPublications.length > 0);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Modais de detalhe
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [enlargedPhoto, setEnlargedPhoto] = useState<{ src: string; title: string } | null>(null);

  // Instâncias ativas sincronizadas com o idioma selecionado
  const activeProject = selectedProject
    ? currentProjects.find((p) => p.id === selectedProject.id) || selectedProject
    : null;
  const activeExperience = selectedExperience
    ? currentExperiences.find((e) => e.id === selectedExperience.id) || selectedExperience
    : null;
  const activeCert = selectedCert
    ? currentCerts.find((c) => c.id === selectedCert.id) || selectedCert
    : null;

  // Estados de formulário e scroll
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  // Ativação da animação suave de subida ao fazer scroll
  useScrollReveal([lang, portfolio, currentStack, currentProjects, currentExperiences, currentEducation, currentCerts]);

  const navLabels: Record<string, string> = {
    about: t.nav.about,
    stack: t.nav.stack,
    projects: t.nav.projects,
    experience: t.nav.experience,
    education: t.nav.education,
    contact: t.nav.contact
  };
  const navItems: Array<readonly [string, string]> = [
    ["home", t.nav.home],
    ...orderedSections.filter((key) => navLabels[key] && isVisible(key)).map((key) => [key, navLabels[key]] as const)
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActiveSection(e.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px" }
    );

    navItems.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, portfolio]);

  const nextTheme = () =>
    setTheme(theme === "dark" ? "light" : theme === "light" ? "system" : "dark");
  const ThemeIcon = theme === "system" ? Monitor : theme === "light" ? Sun : Moon;

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const message = String(f.get("message") || "").trim();

    const errors: Record<string, string> = {};
    if (name.length < 2) errors.name = t.contact.nameError;
    if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = t.contact.emailError;
    if (message.length < 10) errors.message = t.contact.messageError;

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    window.location.href = `mailto:${currentProfile.email}?subject=${encodeURIComponent(
      t.contact.emailSubject(name)
    )}&body=${encodeURIComponent(`${message}\n\n${t.contact.emailBodyFrom(name, email)}`)}`;
  };

  const sectionNodes: Record<string, React.ReactNode> = {
    /* 4. Sobre Mim */
    about: (
        <section id="about" className="section">
          <div className="section-head">
            <h2 className="section-title">{t.about.title}</h2>
          </div>

          <div className="about-wrap">
            <div className="about-copy">
              <p className="about-text-lead">{t.about.lead}</p>
              <p className="about-text">{t.about.text}</p>
            </div>
            <dl className="about-areas">
              {[
                [t.about.meta1Title, t.about.meta1Desc],
                [t.about.meta2Title, t.about.meta2Desc],
                [t.about.meta3Title, t.about.meta3Desc]
              ].map(([title, desc]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
    ),
    /* 5. Stack Tecnológica */
    stack: (
        <section id="stack" className="section">
          <div className="section-head reveal-card">
            <h2 className="section-title">{t.stack.title}</h2>
            <p className="section-desc">{t.stack.desc}</p>
          </div>

          <div className="stack-grid">
            {currentStack.map((cat, idx) => (
              <SkillGroupCard
                key={cat.name}
                category={cat}
                className="reveal-card"
                style={{ "--reveal-delay": `${(idx % 3) * 90}ms` } as React.CSSProperties}
              />
            ))}
          </div>
        </section>
    ),
    /* 6. Projectos Técnicos */
    projects: (
        <section id="projects" className="section">
          <div className="section-head reveal-card">
            <h2 className="section-title">{t.projects.title}</h2>
            <p className="section-desc">{t.projects.desc}</p>
          </div>

          <div className="case-list-wrap">
            {featuredProjects.map((proj) => (
              <FeaturedProject key={proj.id} project={proj} labels={t.projects} onSelect={setSelectedProject} />
            ))}
          </div>

          {motionProjects.length > 0 && (
            <div className="motion-block">
              <h3 className="sub-title">{t.projects.motionTitle}</h3>
              <p className="section-desc">{t.projects.motionDesc}</p>
              <div className="motion-row">
                {motionProjects.map((proj) => (
                  <VideoFigure
                    key={proj.id}
                    src={proj.videoUrl!}
                    title={proj.name}
                    caption={t.projects.motionCaption}
                    portrait={proj.id === "mambos"}
                  />
                ))}
              </div>
            </div>
          )}

          {otherProjects.length > 0 && (
            <>
              <h3 className="sub-title">{t.projects.otherTitle}</h3>
              <p className="section-desc">{t.projects.otherDesc}</p>
              <div className="projects-grid">
                {otherProjects.map((proj) => (
                  <ProjectCard
                    key={proj.id}
                    project={proj}
                    onSelect={setSelectedProject}
                    exploreLabel={t.projects.viewDetails}
                    codeLabel={t.projects.code}
                    className="reveal-card"
                  />
                ))}
              </div>
            </>
          )}
        </section>
    ),
    /* 7. Experiência Profissional */
    experience: (
        <section id="experience" className="section">
          <div className="section-head reveal-card">
            <h2 className="section-title">{t.experience.title}</h2>
            <p className="section-desc">{t.experience.desc}</p>
          </div>

          <div className="experience-list">
            {currentExperiences.map((exp, idx) => (
              <ExperienceCard
                key={exp.id}
                experience={exp}
                onSelect={setSelectedExperience}
                lang={lang}
                className="reveal-card"
                style={{ "--reveal-delay": `${(idx % 2) * 100}ms` } as React.CSSProperties}
              />
            ))}
          </div>
        </section>
    ),
    /* 8. Formação & Certificações */
    education: (
        <section id="education" className="section">
          <div className="section-head reveal-card">
            <h2 className="section-title">{t.education.title}</h2>
          </div>

          <div className="edu-grid">
            {currentEducation.map((edu, idx) => (
              <div
                key={edu.school}
                className="edu-card reveal-card"
                tabIndex={0}
                style={{ "--reveal-delay": `${(idx % 3) * 90}ms` } as React.CSSProperties}
              >
                <div className="edu-card-top">
                  <div className="edu-icon-wrap">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <span className="edu-period">{edu.period}</span>
                    <h3 className="edu-degree">{edu.degree}</h3>
                    <h4 className="edu-school">{edu.school}</h4>
                  </div>
                </div>
                <p className="edu-desc">{edu.description}</p>
                <ul className="edu-bullets">
                  {edu.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="moments">
            <h3 className="sub-title">{t.education.momentsTitle}</h3>
            <div className="moments-row">
              {MOMENTS.map((m) => {
                const caption = t.education.moments[m.key];
                return m.video ? (
                  <VideoFigure key={m.key} src={m.src} title={m.video} caption={caption} portrait />
                ) : (
                  <figure key={m.key} className={`moment-photo ${m.size ? `is-${m.size}` : ""}`}>
                    <button type="button" onClick={() => setEnlargedPhoto({ src: m.src, title: caption })}>
                      <img src={m.src} alt={caption} loading="lazy" style={{ objectPosition: m.focus }} />
                    </button>
                    <figcaption>{caption}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>

          <div className="certs-section">
            <h3 className="certs-heading reveal-card">
              <Award size={18} /> {t.education.certsHeading}
            </h3>
            <div className="certs-grid">
              {currentCerts.map((c, idx) => {
                const thumb = c.thumbnail || (c.isImage ? c.file : undefined);
                return (
                  <div
                    key={c.id}
                    className="cert-card reveal-card"
                    style={{ "--reveal-delay": `${(idx % 4) * 80}ms` } as React.CSSProperties}
                    tabIndex={0}
                    role="button"
                    onClick={() => setSelectedCert(c)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedCert(c);
                      }
                    }}
                  >
                    <div className="cert-card-main">
                      <div className="cert-card-header">
                        <span className="cert-verified">
                          <CheckCircle2 size={13} /> {t.education.confirmed}
                        </span>
                        <span className="cert-date">{c.date}</span>
                      </div>
                      <h4 className="cert-title">{c.title}</h4>
                      <p className="cert-issuer">{c.issuer}</p>
                      <div className="cert-card-action">
                        <span>{t.education.viewDoc}</span>
                        <Eye size={13} />
                      </div>
                    </div>
                    {thumb && (
                      <div className="cert-thumb-wrap">
                        <img
                          src={thumb}
                          alt={`Miniatura de ${c.title}`}
                          className="cert-thumb-img"
                          loading="lazy"
                        />
                        <div className="cert-thumb-overlay" aria-hidden="true">
                          <Eye size={14} />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
    ),
    /* Cursos e Formações (gerido no painel admin) */
    courses: (
        <section id="courses" className="section">
          <div className="section-head reveal-card">
            <h2 className="section-title">{lang === "pt" ? "Cursos & Workshops" : "Courses & Workshops"}</h2>
          </div>
          <div className="edu-grid">
            {currentCourses.map((course, idx) => (
              <div
                key={course.id}
                className="edu-card reveal-card"
                tabIndex={0}
                style={{ "--reveal-delay": `${(idx % 3) * 90}ms` } as React.CSSProperties}
              >
                <div className="edu-card-top">
                  <div className="edu-icon-wrap">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    {course.date && <span className="edu-period">{course.date}</span>}
                    <h3 className="edu-degree">{course.title}</h3>
                    <h4 className="edu-school">{course.provider}</h4>
                  </div>
                </div>
                {course.description && <p className="edu-desc">{course.description}</p>}
                {(course.url || course.file) && (
                  <a
                    className="cert-card-action"
                    href={course.url || course.file}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{t.education.viewDoc}</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
    ),
    /* Publicações (gerido no painel admin) */
    publications: (
        <section id="publications" className="section">
          <div className="section-head reveal-card">
            <h2 className="section-title">{lang === "pt" ? "Publicações & Eventos" : "Publications & Events"}</h2>
          </div>
          <div className="edu-grid">
            {currentPublications.map((pub, idx) => (
              <div
                key={pub.id}
                className="edu-card reveal-card"
                tabIndex={0}
                style={{ "--reveal-delay": `${(idx % 3) * 90}ms` } as React.CSSProperties}
              >
                <div className="edu-card-top">
                  <div className="edu-icon-wrap">
                    <Newspaper size={20} />
                  </div>
                  <div>
                    {pub.date && <span className="edu-period">{pub.date}</span>}
                    <h3 className="edu-degree">{pub.title}</h3>
                    {pub.publisher && <h4 className="edu-school">{pub.publisher}</h4>}
                  </div>
                </div>
                {pub.excerpt && <p className="edu-desc">{pub.excerpt}</p>}
                {pub.url && (
                  <a className="cert-card-action" href={pub.url} target="_blank" rel="noopener noreferrer">
                    <span>{lang === "pt" ? "Ler mais" : "Read more"}</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
    ),
    /* 9. Contacto */
    contact: (
        <section id="contact" className="section">
          <div className="section-head">
            <h2 className="section-title">{t.contact.title}</h2>
            <p className="section-desc">{t.contact.desc}</p>
          </div>

          <div className="contact-grid">
            <div className="contact-info-col">
              <h3>{t.contact.directTitle}</h3>
              <p className="contact-sub">{t.contact.directSub}</p>

              <div className="contact-links-box">
                <a href={`mailto:${currentProfile.email}`} className="contact-link-row">
                  <div className="cl-icon">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="cl-label">{t.contact.emailLabel}</span>
                    <span className="cl-val">{currentProfile.email}</span>
                  </div>
                </a>

                <a href={`tel:${currentProfile.phone.replace(/\s+/g, "")}`} className="contact-link-row">
                  <div className="cl-icon">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="cl-label">{t.contact.phoneLabel}</span>
                    <span className="cl-val">{currentProfile.phone}</span>
                  </div>
                </a>

                <div className="contact-link-row static">
                  <div className="cl-icon">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <span className="cl-label">{t.contact.locationLabel}</span>
                    <span className="cl-val">{currentProfile.location}</span>
                  </div>
                </div>
              </div>

              <h4 className="profiles-title">{t.contact.profilesTitle}</h4>
              <div className="profiles-mini-grid">
                <a
                  href={currentProfile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-pill"
                >
                  <Github size={15} /> <span>GitHub</span>
                  <ExternalLink size={11} className="pill-ext" />
                </a>
                <a
                  href={currentProfile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-pill"
                >
                  <Linkedin size={15} /> <span>LinkedIn</span>
                  <ExternalLink size={11} className="pill-ext" />
                </a>
                <a
                  href={currentProfile.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-pill"
                >
                  <LeetCodeIcon size={15} /> <span>LeetCode</span>
                  <ExternalLink size={11} className="pill-ext" />
                </a>
                <a
                  href={currentProfile.codeforces}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-pill"
                >
                  <CodeforcesIcon size={15} /> <span>Codeforces</span>
                  <ExternalLink size={11} className="pill-ext" />
                </a>
              </div>
            </div>

            <form onSubmit={handleContactSubmit} noValidate className="contact-form-box">
              <h3>{t.contact.formTitle}</h3>
              <p className="form-sub">{t.contact.formSub}</p>

              <label className="form-field">
                <span>{t.contact.nameLabel}</span>
                <input
                  name="name"
                  type="text"
                  placeholder={t.contact.namePlaceholder}
                  aria-invalid={!!formErrors.name}
                />
                {formErrors.name && <em className="field-error">{formErrors.name}</em>}
              </label>

              <label className="form-field">
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  placeholder={t.contact.emailPlaceholder}
                  aria-invalid={!!formErrors.email}
                />
                {formErrors.email && <em className="field-error">{formErrors.email}</em>}
              </label>

              <label className="form-field">
                <span>{t.contact.messageLabel}</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder={t.contact.messagePlaceholder}
                  aria-invalid={!!formErrors.message}
                />
                {formErrors.message && <em className="field-error">{formErrors.message}</em>}
              </label>

              <button className="btn solid form-submit" type="submit">
                <Mail size={15} /> {t.contact.submitBtn}
              </button>
            </form>
          </div>
        </section>
    ),
  };


  if (!portfolio) {
    return <div className="page-loading" aria-busy="true" aria-label="A carregar" />;
  }

  if (!portfolio.sitePublished) {
    return (
      <main className="maintenance-page">
        <span className="mark">&lt;P&gt;</span>
        <h1>{currentProfile.name}</h1>
        <p>{portfolio.maintenanceMessage}</p>
      </main>
    );
  }
  return (
    <>
      {/* 1. Header / Navegação Principal */}
      <header className="top">
        <a href="#home" className="logo" aria-label="Paulo Cardoso — Início">
          <span className="mark">&lt;P&gt;</span>
          <span className="logo-name">PAULO CARDOSO</span>
        </a>

        <nav className={menuOpen ? "open" : ""} aria-label="Navegação Principal">
          {navItems.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "act" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="tools">
          {/* Seletor de Idioma (PT / EN) */}
          <div
            className="lang-select-wrapper"
            title={lang === "pt" ? "Alternar idioma / Switch language" : "Switch language / Alternar idioma"}
          >
            <Globe size={14} className="lang-select-icon" />
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="lang-select-btn"
              aria-label={lang === "pt" ? "Selecionar idioma" : "Select language"}
            >
              <option value="pt">PT</option>
              <option value="en">EN</option>
            </select>
            <ChevronDown size={11} className="lang-select-arrow" />
          </div>

          <a
            href={currentProfile.cvFile}
            download={currentProfile.cvDownload}
            className="nav-cv-btn"
            title={lang === "pt" ? "Descarregar Currículo em PDF" : "Download Resume in PDF"}
          >
            <Download size={14} /> CV
          </a>

          <button
            className="icon-btn"
            onClick={nextTheme}
            aria-label={`Mudar tema (actual: ${theme})`}
            title={`Tema: ${theme}`}
          >
            <ThemeIcon size={16} />
          </button>

          <button
            className="icon-btn burger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <main>
        {/* 3. Hero Section — Apresentação Pessoal */}
        <section id="home" className="hero-section">
          <div className="hero-grid">
            <div className="hero-content">
              <h1 className="hero-name">{currentProfile.name}</h1>
              <h2 className="hero-title">{currentProfile.title}</h2>

              <p className="hero-lead">{currentProfile.lead}</p>

              <p className="hero-bio">{currentProfile.shortBio}</p>

              <div className="hero-actions">
                <a className="btn solid" href="#projects">
                  {t.hero.viewProjects}
                </a>
                <a className="btn outline" href="#contact">
                  <Mail size={15} /> {t.hero.contact}
                </a>
                <a
                  className="btn outline"
                  href={currentProfile.cvFile}
                  download={currentProfile.cvDownload}
                >
                  <Download size={15} /> {t.hero.downloadCv}
                </a>
              </div>

              <div className="hero-social-list" aria-label="Redes e contactos">
                <a
                  href={currentProfile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-item"
                  title="GitHub"
                >
                  <Github size={16} /> <span>GitHub</span>
                </a>
                <a
                  href={currentProfile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-item"
                  title="LinkedIn"
                >
                  <Linkedin size={16} /> <span>LinkedIn</span>
                </a>
                <a
                  href={currentProfile.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-item"
                  title="LeetCode"
                >
                  <LeetCodeIcon size={16} /> <span>LeetCode</span>
                </a>
                <a
                  href={currentProfile.codeforces}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-item"
                  title="Codeforces"
                >
                  <CodeforcesIcon size={16} /> <span>Codeforces</span>
                </a>
                <a
                  href={`mailto:${currentProfile.email}`}
                  className="hero-social-item"
                  title="Email"
                >
                  <Mail size={16} /> <span>Email</span>
                </a>
              </div>
            </div>

            <div className="hero-image-wrap">
              <div className="photo-container">
                {!photoError ? (
                  <img
                    src={currentProfile.photo}
                    alt={`Fotografia de ${currentProfile.name}`}
                    className="hero-photo"
                    width={806}
                    height={806}
                    onError={() => setPhotoError(true)}
                  />
                ) : (
                  <div className="photo-fallback">
                    <span>PC</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

{orderedSections.filter(isVisible).map((key) => (
          <React.Fragment key={key}>{sectionNodes[key]}</React.Fragment>
        ))}

      </main>

      {/* 10. Footer */}
      <footer className="footer">
        <div className="footer-wrap">
          <div className="footer-left">
            <span>&copy; {new Date().getFullYear()} <strong>{currentProfile.name}</strong>. Full-Stack Software Developer.</span>
            <span className="footer-sub">{currentProfile.location} &bull; 42 Luanda &bull; {t.footer.rights}</span>
          </div>

          <div className="footer-links">
            <a href={currentProfile.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            &bull;
            <a href={currentProfile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            &bull;
            <a href={currentProfile.leetcode} target="_blank" rel="noopener noreferrer">
              LeetCode
            </a>
            &bull;
            <a href={currentProfile.codeforces} target="_blank" rel="noopener noreferrer">
              Codeforces
            </a>
            &bull;
            <a href={currentProfile.cvFile} download={currentProfile.cvDownload}>
              CV (PDF)
            </a>
            &bull;
            <a href="/admin" rel="nofollow">
              Admin
            </a>
          </div>
        </div>
      </footer>

      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          className="totop-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={t.footer.backToTop}
          title={t.footer.backToTop}
        >
          <ArrowUp size={16} />
        </button>
      )}

      {/* MODAL 1: Detalhes do Projecto */}
      {activeProject && (
        <DetailModal
          isOpen={true}
          onClose={() => setSelectedProject(null)}
          title={activeProject.name}
          badge={activeProject.category}
          subtitle={activeProject.subtitle}
        >
          {/* Demonstração em Vídeo (se existir) */}
          {activeProject.videoUrl && (
            <div className="modal-media-block">
              <h4 className="media-heading">{t.projects.videoDemo}</h4>
              <video
                src={activeProject.videoUrl}
                controls
                playsInline
                preload="metadata"
                className="modal-video-player"
                poster={
                  activeProject.videoUrl.startsWith("motion/")
                    ? activeProject.videoUrl.replace(/\.\w+$/, "-poster.webp")
                    : activeProject.coverImage
                }
              >
                O seu navegador não suporta a reprodução deste vídeo.
              </video>
            </div>
          )}

          {/* Imagem de Capa ou Galeria (se existir e não tiver vídeo duplicado) */}
          {activeProject.coverImage && !activeProject.videoUrl && (
            <div className="modal-media-block">
              <img
                src={activeProject.coverImage}
                alt={`Imagem do projecto ${activeProject.name}`}
                className="modal-cover-img modal-cover-clickable"
                onClick={() =>
                  setEnlargedPhoto({
                    src: activeProject.coverImage!,
                    title: activeProject.name
                  })
                }
                title={lang === "en" ? "Click to enlarge" : "Clique para ampliar"}
              />
            </div>
          )}

          {/* Galeria de Fotos Adicionais (ex: IMEL Defesa) */}
          {activeProject.galleryImages && activeProject.galleryImages.length > 1 && (
            <div className="modal-gallery-row">
              {activeProject.galleryImages.map((imgSrc, idx) => (
                <img
                  key={idx}
                  src={imgSrc}
                  alt={`Fotografia ${idx + 1} de ${activeProject.name}`}
                  className="modal-gallery-thumb modal-cover-clickable"
                  onClick={() =>
                    setEnlargedPhoto({
                      src: imgSrc,
                      title: `${activeProject.name} — ${lang === "en" ? "Photo" : "Fotografia"} ${idx + 1}`
                    })
                  }
                  title={lang === "en" ? "Click to enlarge" : "Clique para ampliar"}
                />
              ))}
            </div>
          )}

          <div className="modal-sec">
            <h4>{t.projects.overview}</h4>
            <p>{activeProject.summary}</p>
          </div>

          <div className="modal-sec">
            <h4>{t.projects.problem}</h4>
            <p>{activeProject.problem}</p>
          </div>

          {activeProject.contribution && activeProject.contribution.length > 0 && (
            <div className="modal-sec">
              <h4>{t.projects.contribution}</h4>
              <ul className="modal-bullet-list">
                {activeProject.contribution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="modal-sec">
            <h4>{t.projects.architecture}</h4>
            <p>{activeProject.architecture}</p>
          </div>

          <div className="modal-sec">
            <h4>{activeProject.status === "in_development" ? t.projects.plannedFeatures : t.projects.features}</h4>
            <ul className="modal-bullet-list">
              {activeProject.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>

          <div className="modal-sec">
            <h4>{t.projects.tech}</h4>
            <div className="modal-tag-cloud">
              {activeProject.tech.map((techItem) => {
                const iconUrl = getTechIconUrl(techItem);
                const slug = getTechSlug(techItem);
                return (
                  <span key={techItem} className="tech-pill active" data-tech={slug}>
                    {iconUrl && (
                      <img
                        src={iconUrl}
                        alt=""
                        aria-hidden="true"
                        className="tech-pill-icon"
                        data-tech={slug}
                        loading="lazy"
                      />
                    )}
                    <span>{techItem}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {activeProject.learnings && (
            <div className="modal-sec">
              <h4>{t.projects.learnings}</h4>
              <p>{activeProject.learnings}</p>
            </div>
          )}

          <div className="modal-actions-footer">
            {activeProject.demo && (
              <a className="btn solid" href={activeProject.demo} target="_blank" rel="noopener noreferrer">
                {activeProject.status === "in_development" ? t.projects.visitRestricted : t.projects.visit}{" "}
                <ExternalLink size={14} />
              </a>
            )}
            {activeProject.github && (
              <a
                className="btn outline"
                href={activeProject.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.projects.viewGithub} <ExternalLink size={14} />
              </a>
            )}
            <button className="btn outline" onClick={() => setSelectedProject(null)}>
              {t.projects.close}
            </button>
          </div>
        </DetailModal>
      )}

      {/* MODAL 2: Detalhes da Experiência */}
      {activeExperience && (
        <DetailModal
          isOpen={true}
          onClose={() => setSelectedExperience(null)}
          title={activeExperience.role}
          badge={activeExperience.period}
          subtitle={`${activeExperience.company} — ${activeExperience.location}`}
          logo={activeExperience.companyLogo}
        >
          {/* Galeria de Fotos da Equipa / Hackathon (se existir) */}
          {activeExperience.photos && activeExperience.photos.length > 0 && (
            <div className="modal-media-block">
              <div className="modal-media-header">
                <h4 className="media-heading">
                  {t.experience.galleryHeading} ({activeExperience.photos.length}{" "}
                  {activeExperience.photos.length === 1
                    ? t.experience.photoUnitSingle
                    : t.experience.photoUnitPlural})
                </h4>
                <span className="media-subhint">{t.experience.clickToEnlarge}</span>
              </div>
              <div className="modal-photo-gallery">
                {activeExperience.photos.map((p, i) => (
                  <button
                    key={i}
                    type="button"
                    className="gallery-photo-btn"
                    onClick={() =>
                      setEnlargedPhoto({
                        src: p,
                        title: `${activeExperience.company} — ${lang === "en" ? "Photo" : "Fotografia"} ${i + 1}`
                      })
                    }
                    title={t.experience.clickToEnlarge}
                  >
                    <img
                      src={p}
                      alt={`Foto ${i + 1} de ${activeExperience.company}`}
                      className="gallery-photo"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Certificado Associado à Experiência */}
          {activeExperience.certificateFile && (
            <div className="modal-media-block">
              <div className="modal-media-header">
                <h4 className="media-heading">{t.experience.certHeading}</h4>
                <span className="media-subhint">{t.experience.clickToEnlarge}</span>
              </div>
              <div
                className="cert-preview-box cert-clickable"
                onClick={() =>
                  setEnlargedPhoto({
                    src: activeExperience.certificateFile!,
                    title:
                      activeExperience.certificateLabel ||
                      (lang === "en" ? "Official Certificate" : "Certificado Oficial")
                  })
                }
                title={t.experience.clickToEnlarge}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setEnlargedPhoto({
                      src: activeExperience.certificateFile!,
                      title:
                        activeExperience.certificateLabel ||
                        (lang === "en" ? "Official Certificate" : "Certificado Oficial")
                    });
                  }
                }}
              >
                <img
                  src={activeExperience.certificateFile}
                  alt={activeExperience.certificateLabel || (lang === "en" ? "Certificate" : "Certificado")}
                  className="cert-preview-img"
                />
              </div>
            </div>
          )}

          <div className="modal-sec">
            <h4>{t.experience.overview}</h4>
            <p>{activeExperience.summary}</p>
          </div>

          <div className="modal-sec">
            <h4>{t.experience.responsibilities}</h4>
            <ul className="modal-bullet-list">
              {activeExperience.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>

          <div className="modal-sec">
            <h4>{t.experience.skills}</h4>
            <div className="modal-tag-cloud">
              {activeExperience.tech.map((tItem) => {
                const iconUrl = getTechIconUrl(tItem);
                const slug = getTechSlug(tItem);
                return (
                  <span key={tItem} className="tech-pill active" data-tech={slug}>
                    {iconUrl && (
                      <img
                        src={iconUrl}
                        alt=""
                        aria-hidden="true"
                        className="tech-pill-icon"
                        data-tech={slug}
                        loading="lazy"
                      />
                    )}
                    <span>{tItem}</span>
                  </span>
                );
              })}
            </div>
          </div>

          <div className="modal-actions-footer">
            <button className="btn solid" onClick={() => setSelectedExperience(null)}>
              {t.experience.close}
            </button>
          </div>
        </DetailModal>
      )}

      {/* MODAL 3: Visualização de Certificado */}
      {activeCert && (
        <DetailModal
          isOpen={true}
          onClose={() => setSelectedCert(null)}
          title={activeCert.title}
          badge={activeCert.date}
          subtitle={activeCert.issuer}
        >
          <div className="cert-modal-body">
            {activeCert.isImage ? (
              <div className="cert-img-container">
                <img
                  src={activeCert.file}
                  alt={activeCert.title}
                  className="cert-full-img"
                />
              </div>
            ) : (
              <div className="cert-pdf-container">
                <iframe
                  src={activeCert.file}
                  title={activeCert.title}
                  className="cert-pdf-iframe"
                />
              </div>
            )}
          </div>

          <div className="modal-actions-footer">
            <a
              className="btn solid"
              href={activeCert.file}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={14} /> {t.education.openOriginal}
            </a>
            <a
              className="btn outline"
              href={activeCert.file}
              download
            >
              <Download size={14} /> {t.education.download}
            </a>
            <button className="btn outline" onClick={() => setSelectedCert(null)}>
              {t.education.close}
            </button>
          </div>
        </DetailModal>
      )}

      {/* MODAL 4: Visualização Ampliada de Fotografia / Registo */}
      {enlargedPhoto && (
        <DetailModal
          isOpen={true}
          onClose={() => setEnlargedPhoto(null)}
          title={enlargedPhoto.title}
          badge={lang === "en" ? "Gallery" : "Galeria"}
        >
          <div className="cert-img-container">
            <img
              src={enlargedPhoto.src}
              alt={enlargedPhoto.title}
              className="cert-full-img"
            />
          </div>
          <div className="modal-actions-footer">
            <a
              className="btn solid"
              href={enlargedPhoto.src}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={14} /> {lang === "en" ? "Open original image" : "Abrir imagem original"}
            </a>
            <button className="btn outline" onClick={() => setEnlargedPhoto(null)}>
              {t.projects.close}
            </button>
          </div>
        </DetailModal>
      )}
    </>
  );
}
