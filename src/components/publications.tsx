import React from "react";
import { ArrowUpRight } from "lucide-react";
import { publicationsData } from "../data/projects";

const text = {
  id: { title: "Publikasi", authors: "Penulis", scholar: "Lihat di Google Scholar" },
  en: { title: "Publications", authors: "Author", scholar: "View on Google Scholar" },
};

export function PublicationsSection({ lang }: { lang: "id" | "en" }) {
  const c = text[lang];
  if (publicationsData.length === 0) return null;

  return (
    <div className="wrap grid gap-10 py-24 lg:grid-cols-12">
      <h2 className="h2 lg:col-span-4">{c.title}</h2>
      <div className="space-y-12 lg:col-span-8">
        {publicationsData.map((pub) => (
          <article key={pub.id}>
            <h3 className="text-xl font-bold leading-snug sm:text-2xl">{pub.title}</h3>
            <p className="muted mt-3 text-sm">
              {c.authors}: {pub.authors}, {pub.year}
            </p>
            <p className="muted mt-4 max-w-2xl leading-relaxed">{pub.abstract[lang]}</p>
            <a href={pub.scholarUrl} target="_blank" rel="noopener noreferrer" className="link mt-5">
              {c.scholar} <ArrowUpRight size={15} />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
