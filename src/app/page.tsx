"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, ChevronDown, Code2, AlertCircle, Send,
  Menu, X, Sun, Moon, Download, Copy,
} from "lucide-react";
import { FaLinkedin, FaYoutube, FaGithub, FaWhatsapp } from "react-icons/fa";

import { copy as t } from "../data/copy";
import { profileData } from "../data/profile";
import { projectsData, Project } from "../data/projects";
import { PublicationsSection } from "../components/publications";

const WA_NUMBER_INTL = "6281366451989";
const WA_NUMBER_DISPLAY = "0813-6645-1989";
const CV_PATH = "/CV-Firman-Damai-Zebua.pdf";

const waLink = (lang: "id" | "en") => {
  const text =
    lang === "id"
      ? "Halo Firman, saya melihat portofolio Anda dan ingin berdiskusi."
      : "Hi Firman, I saw your portfolio and would like to talk.";
  return `https://wa.me/${WA_NUMBER_INTL}?text=${encodeURIComponent(text)}`;
};

const GITHUB_URL = "https://github.com/dafirfirman";
const LINKEDIN_URL = "https://www.linkedin.com/in/firman-damai-zebua-87a113328/";
const YOUTUBE_URL = "https://www.youtube.com/@mr.coding-21";

const extra = {
  id: {
    hello: "Halo, saya Firman Damai Zebua.",
    aboutTitle: "Tentang saya",
    aboutText: "Guru Koding & AI di SMK dan mahasiswa S2 Teknik Informatika USU.",
    aboutLink: "Selengkapnya",
    workTitle: "Karya saya",
    workText: "ClassTrack, sistem manajemen sekolah, serta aplikasi mobile dan web lainnya.",
    workLink: "Lihat proyek",
    follow: "Ikuti saya",
    down: "Gulir ke proyek",
    visit: "Kunjungi ClassTrack",
    others: "Proyek lainnya",
  },
  en: {
    hello: "Hi, I'm Firman Damai Zebua.",
    aboutTitle: "About me",
    aboutText: "Coding & AI teacher at a vocational school and Informatics Master's student at USU.",
    aboutLink: "Learn more",
    workTitle: "My work",
    workText: "ClassTrack, a school management system, plus other mobile and web apps.",
    workLink: "Browse projects",
    follow: "Follow me",
    down: "Scroll to projects",
    visit: "Visit ClassTrack",
    others: "Other projects",
  },
};

const Rotator = ({ words }: { words: string[] }) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length]);
  const word = words[i % words.length];
  return (
    <span key={`${i}-${word}`} className="rot">
      {word}
    </span>
  );
};

const Socials = ({ lang }: { lang: "id" | "en" }) => (
  <div className="-ml-2 flex gap-1">
    {[
      { href: waLink(lang), label: "WhatsApp", Icon: FaWhatsapp },
      { href: GITHUB_URL, label: "GitHub", Icon: FaGithub },
      { href: LINKEDIN_URL, label: "LinkedIn", Icon: FaLinkedin },
      { href: YOUTUBE_URL, label: "YouTube", Icon: FaYoutube },
    ].map(({ href, label, Icon }) => (
      <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={label}>
        <Icon size={18} />
      </a>
    ))}
  </div>
);

export default function Home() {
  const [isDark, setIsDark] = useState(true);
  const [lang, setLang] = useState<"id" | "en">("id");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "", honeypot: "" });


  const c = t[lang];
  const x = extra[lang];
  const [featured, ...others] = projectsData;
  const marqueeItems = c.skills.groups.flatMap((g) => g.items);
  const navKeys = ["about", "projects", "publications", "journey", "services", "contact"] as const;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFormStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" });
      } else {
        setFormStatus("error");
        setErrorMessage(data.error || c.contact.failError);
      }
    } catch (err) {
      console.error(err);
      setFormStatus("error");
      setErrorMessage(c.contact.netError);
    }
  };

  const handleCopyWA = () => {
    navigator.clipboard.writeText("081366451989");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="top" data-theme={isDark ? "dark" : "light"} className="pf">
      <header
        className="hair fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md"
        style={{ background: "color-mix(in srgb, var(--bg) 88%, transparent)" }}
      >
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2 text-lg font-bold">
            <Code2 size={22} className="accent" aria-hidden="true" />
            Firman Damai
          </a>
          <nav className="hidden items-center gap-7 text-sm lg:flex">
            {navKeys.map((k) => (
              <a key={k} href={`#${k}`} className="muted transition-colors hover:text-[var(--fg)]">
                {c.nav[k]}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <button onClick={() => setLang(lang === "id" ? "en" : "id")} className="icon-btn text-sm font-bold" aria-label={lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}>
              {lang === "id" ? "EN" : "ID"}
            </button>
            <button onClick={() => setIsDark(!isDark)} className="icon-btn" aria-label={isDark ? "Light theme" : "Dark theme"}>
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="icon-btn lg:hidden" aria-label="Menu" aria-expanded={menuOpen}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col gap-5 px-6 pt-24" style={{ background: "var(--bg)" }}>
          {navKeys.map((k) => (
            <a key={k} href={`#${k}`} onClick={() => setMenuOpen(false)} className="text-3xl font-bold">
              {c.nav[k]}
            </a>
          ))}
        </div>
      )}

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <span className="rule" />
              <p className="mt-8 text-lg">{x.hello}</p>
              <h1 className="hero-title mt-2">
                <span className="line-mask">
                  <span style={{ ["--d" as string]: "0.1s" }}>{c.hero.lead}</span>
                </span>
                <span className="line-mask">
                  <span style={{ ["--d" as string]: "0.25s" }}>
                    <Rotator words={c.hero.phrases} />
                  </span>
                </span>
              </h1>
              <p className="muted mt-4 max-w-sm leading-relaxed">{c.hero.bio}</p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a href="#projects" className="scroll-dot" aria-label={x.down}>
                  <ChevronDown size={28} />
                </a>
                <a href={waLink(lang)} target="_blank" rel="noopener noreferrer" className="link">
                  <FaWhatsapp size={16} /> {c.hero.chatWA}
                </a>
                <a href={CV_PATH} download className="link">
                  <Download size={15} /> {c.hero.downloadCV}
                </a>
              </div>
            </div>

            <div className="hero-photo">
              <Image src="/hero-firman.webp" alt={profileData.fullName} fill priority sizes="(min-width: 1024px) 40rem, 90vw" />
            </div>

            <aside className="hero-side hair divide-y divide-[var(--line)] border-t lg:border-t-0">
              <div className="py-7">
                <h2 className="side-title">{x.aboutTitle}</h2>
                <p className="muted mt-3 text-sm leading-relaxed">{x.aboutText}</p>
                <a href="#about" className="link mt-4">{x.aboutLink} <ArrowRight size={14} /></a>
              </div>
              <div className="py-7">
                <h2 className="side-title">{x.workTitle}</h2>
                <p className="muted mt-3 text-sm leading-relaxed">{x.workText}</p>
                <a href="#projects" className="link mt-4">{x.workLink} <ArrowRight size={14} /></a>
              </div>
              <div className="py-7">
                <h2 className="side-title mb-2">{x.follow}</h2>
                <Socials lang={lang} />
              </div>
            </aside>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={`${item}-${i}`} className="marquee-item text-2xl font-semibold">
                <span>{item}</span>
                <span className="accent">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* PROJECTS */}
        <section id="projects" className="wrap py-24">
          <h2 className="h2">{c.projects.title}</h2>
          <p className="muted mt-3 max-w-lg">{c.projects.subtitle}</p>

          <article className="mt-12">
            <a href={featured.demoUrl} target="_blank" rel="noopener noreferrer" className="shot aspect-[16/9]">
              <Image src={featured.image} alt={featured.title[lang]} fill sizes="(min-width: 1280px) 76rem, 100vw" />
            </a>
            <div className="mt-8 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h3 className="text-3xl font-bold sm:text-4xl">{featured.title[lang]}</h3>
                <p className="muted mt-4 max-w-lg leading-relaxed">{featured.shortDescription[lang]}</p>
                <p className="muted mt-4 text-sm">{featured.technologies.join(", ")}</p>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <a href={featured.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    {x.visit} <ArrowUpRight size={16} />
                  </a>
                  <button onClick={() => setSelected(featured)} className="link">
                    {c.projects.detail} <ArrowRight size={14} />
                  </button>
                </div>
              </div>
              <ul className="lg:col-span-6">
                {featured.keyFeatures[lang].map((f) => (
                  <li key={f} className="hair border-b py-3 first:border-t">{f}</li>
                ))}
              </ul>
            </div>
          </article>

          <h3 className="mt-24 text-2xl font-bold">{x.others}</h3>
          <div className="mt-10 space-y-16">
            {others.map((p, i) => (
              <article key={p.id} className="grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
                <button
                  onClick={() => setSelected(p)}
                  className={`shot aspect-[2/1] lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
                  aria-label={`${c.projects.detail}: ${p.title[lang]}`}
                >
                  <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 44rem, 100vw" />
                </button>
                <div className="lg:col-span-5">
                  <h4 className="text-2xl font-bold leading-tight">{p.title[lang]}</h4>
                  <p className="muted mt-3 leading-relaxed">{p.shortDescription[lang]}</p>
                  <p className="muted mt-3 text-sm">{p.technologies.join(", ")}</p>
                  <div className="mt-6 flex flex-wrap gap-6">
                    <button onClick={() => setSelected(p)} className="link">
                      {c.projects.detail} <ArrowRight size={14} />
                    </button>
                    {p.demoUrl && (
                      <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="link">
                        {c.projects.liveDemo} <ArrowUpRight size={14} />
                      </a>
                    )}
                    {p.githubUrl && (
                      <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="link">
                        <FaGithub size={14} /> {c.projects.sourceCode}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ABOUT + SKILLS */}
        <section id="about" style={{ background: "var(--band)" }}>
          <div className="wrap grid gap-14 py-24 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="h2">{c.about.title}</h2>
              <div className="muted mt-6 max-w-xl space-y-4 leading-relaxed">
                <p>{c.about.desc1}</p>
                <p>{c.about.desc2}</p>
              </div>
              <a href={CV_PATH} download className="btn btn-line mt-8">
                <Download size={15} /> {c.about.downloadCVBtn}
              </a>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <h3 className="text-xl font-bold">{c.skills.label}</h3>
              <dl className="mt-4">
                {c.skills.groups.map((g) => (
                  <div key={g.title} className="hair border-t py-5">
                    <dt className="font-bold">{g.title}</dt>
                    <dd className="muted mt-1">{g.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="publications">
          <PublicationsSection lang={lang} />
        </section>

        {/* JOURNEY */}
        <section id="journey" className="hair border-t">
          <div className="wrap grid gap-10 py-24 lg:grid-cols-12">
            <h2 className="h2 lg:col-span-4">{c.journey.title}</h2>
            <ol className="lg:col-span-8">
              {c.journey.items.map((item) => (
                <li key={item.role} className="hair grid gap-3 border-t py-7 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_3rem_1fr] sm:gap-5">
                  <span className="muted text-sm">{item.period}</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded bg-white p-1.5">
                    <Image src={item.logo} alt="" width={36} height={36} className="object-contain" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold leading-tight">{item.role}</h3>
                    <p className="text-sm">{item.org}</p>
                    <p className="muted mt-2 max-w-xl text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" style={{ background: "var(--band)" }}>
          <div className="wrap py-24">
            <h2 className="h2">{c.services.title}</h2>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {c.services.items.map((s) => (
                <div key={s.title}>
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="muted mt-3 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <div className="wrap grid gap-14 py-24 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="h2">{c.contact.title}</h2>
              <p className="muted mt-5 max-w-sm">{c.contact.subtitle}</p>
              <p className="mt-8 text-2xl font-bold">{WA_NUMBER_DISPLAY}</p>
              <div className="mt-5 flex flex-wrap items-center gap-5">
                <a href={waLink(lang)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <FaWhatsapp size={16} /> {c.contact.chatWABtn}
                </a>
                <button onClick={handleCopyWA} className="link">
                  <Copy size={14} /> {copied ? c.contact.copiedWA : c.contact.copyWA}
                </button>
              </div>
            </div>
            <div className="lg:col-span-7">
              {formStatus === "success" ? (
                <div role="status">
                  <h3 className="text-2xl font-bold">{c.contact.successTitle}</h3>
                  <p className="muted mt-3 max-w-sm">{c.contact.successDesc}</p>
                  <button onClick={() => setFormStatus("idle")} className="btn btn-line mt-6">
                    {c.contact.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7">
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {formStatus === "error" && (
                    <div className="flex items-center gap-2 rounded border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-500">
                      <AlertCircle size={18} className="shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    <label className="block">
                      <span className="muted text-sm">{c.contact.nameLabel}</span>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={c.contact.namePlaceholder}
                        className="field"
                      />
                    </label>
                    <label className="block">
                      <span className="muted text-sm">{c.contact.emailLabel}</span>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={c.contact.emailPlaceholder}
                        className="field"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="muted text-sm">{c.contact.subjectLabel}</span>
                    <input
                      type="text"
                      required
                      maxLength={150}
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder={c.contact.subjectPlaceholder}
                      className="field"
                    />
                  </label>

                  <label className="block">
                    <span className="muted text-sm">{c.contact.messageLabel}</span>
                    <textarea
                      required
                      rows={4}
                      maxLength={3000}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={c.contact.messagePlaceholder}
                      className="field resize-none"
                    />
                  </label>

                  <button type="submit" disabled={formStatus === "submitting"} className="btn btn-primary disabled:opacity-50">
                    {formStatus === "submitting" ? (
                      <span>{c.contact.sending}</span>
                    ) : (
                      <>
                        <span>{c.contact.sendBtn}</span>
                        <Send size={15} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="hair border-t py-8">
        <div className="wrap flex flex-col items-center justify-between gap-5 text-sm sm:flex-row">
          <span className="muted">© {new Date().getFullYear()} Firman Damai Zebua, Medan</span>
          <Socials lang={lang} />
        </div>
      </footer>

      {selected && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4" onClick={() => setSelected(null)}>
          <div role="dialog" aria-modal="true" aria-label={selected.title[lang]} className="modal-panel p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl font-bold leading-tight sm:text-3xl">{selected.title[lang]}</h3>
              <button onClick={() => setSelected(null)} className="icon-btn shrink-0" aria-label="Close" autoFocus>
                <X size={20} />
              </button>
            </div>
            <div className="shot mt-6 aspect-[16/9]">
              <Image src={selected.image} alt="" fill sizes="42rem" />
            </div>
            {[
              [c.modal.overview, selected.overview[lang]],
              [c.modal.problem, selected.problemStatement[lang]],
              [c.modal.solution, selected.proposedSolution[lang]],
            ].map(([h, body]) => (
              <div key={h} className="mt-6">
                <h4 className="font-bold">{h}</h4>
                <p className="muted mt-1 leading-relaxed">{body}</p>
              </div>
            ))}
            <h4 className="mt-6 font-bold">{c.modal.features}</h4>
            <ul className="muted mt-2 list-disc space-y-1 pl-5">
              {selected.keyFeatures[lang].map((f) => <li key={f}>{f}</li>)}
            </ul>
            <h4 className="mt-6 font-bold">{c.modal.tech}</h4>
            <p className="muted mt-1">{selected.technologies.join(", ")}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              {selected.demoUrl && (
                <a href={selected.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  {c.projects.liveDemo} <ArrowUpRight size={15} />
                </a>
              )}
              {selected.githubUrl && (
                <a href={selected.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                  <FaGithub size={15} /> {c.projects.sourceCode}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
