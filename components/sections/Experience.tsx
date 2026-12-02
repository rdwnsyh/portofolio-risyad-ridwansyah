"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FolderOpen, Mail, X } from "lucide-react";
import { useContent } from "@/lib/i18n";
import { ButtonLink } from "@/components/ui/button";
import { Magnet } from "@/components/shared/Magnet";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function Experience() {
  const { experience, shared } = useContent();
  const railRef = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<{ src: string; alt: string } | null>(
    null,
  );

  // Garis rel terisi mengikuti posisi scroll (seperti referensi)
  useEffect(() => {
    const onScroll = () => {
      const el = railRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const anchor = window.innerHeight * 0.6;
      const pct = Math.max(
        0,
        Math.min(100, ((anchor - rect.top) / rect.height) * 100),
      );
      el.style.setProperty("--rail-fill", `${pct}%`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const total = experience.items.length;

  return (
    <section
      id="experience"
      aria-label={`${experience.title} ${experience.accent}`}
      className="relative scroll-mt-16 border-t border-slate-900 bg-slate-950 pt-3 pb-8 sm:pt-4 sm:pb-10 md:pt-6 md:pb-12 text-slate-100"
    >
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeader
          slug={experience.slug}
          num={experience.num}
          label={experience.label}
          title={experience.title}
          accent={experience.accent}
        />
        <Reveal delay={120}>
          <p className="mt-4 sm:mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-400">
            {experience.sub}
          </p>
        </Reveal>

        {/* Timeline */}
        <div className="relative mx-auto mt-12 sm:mt-14 max-w-[880px] pr-0 pl-[24px] sm:pl-[34px]">
          <div ref={railRef} aria-hidden="true" className="xp-rail" />
          <ol className="flex list-none flex-col">
            {experience.items.map((item, i) => (
              <li
                key={`${item.company}-${item.role}`}
                className="xp-item relative border-b border-slate-800/80 py-8 sm:py-11 pr-0 pb-8 sm:pb-10 pl-[18px] sm:pl-[34px] last:border-b-0"
              >
                {/* Penanda inisial perusahaan di rel */}
                <div
                  aria-hidden="true"
                  className="xp-dot absolute top-9 sm:top-12 left-[-24px] sm:left-[-34px] z-[2] -translate-x-1/2 rounded-full border border-slate-700/80 bg-slate-950 px-2 py-1 sm:px-2.5 sm:py-1.5"
                >
                  <span className="font-mono2 text-[9px] sm:text-[10px] leading-none font-bold tracking-[0.08em] whitespace-nowrap text-slate-300 uppercase select-none">
                    {item.initials}
                  </span>
                </div>

                <Reveal variant="slide-right">
                  <div className="xp-content">
                    <p className="mb-2 flex items-baseline gap-3 sm:gap-4">
                      <span
                        aria-hidden="true"
                        className="font-display text-sm sm:text-base text-slate-500 italic"
                      >
                        {String(total - i).padStart(2, "0")}
                      </span>
                      <span className="font-mono2 text-[11px] sm:text-xs font-medium tracking-[0.14em] text-emerald-300 uppercase">
                        {item.period}
                      </span>
                    </p>
                    <h3 className="xp-role font-display text-[clamp(1.25rem,2.4vw,1.9rem)] leading-[1.18] font-semibold tracking-tight text-balance text-slate-50">
                      {item.role}
                    </h3>
                    <p className="font-display mt-1 mb-3 text-base sm:text-lg text-slate-500 italic">
                      <span aria-hidden="true">at </span>
                      {item.company}
                    </p>
                    <p className="mb-4 max-w-[640px] text-sm sm:text-[15px] leading-[1.7] text-slate-300/90">
                      {item.description}
                    </p>
                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="mb-4 flex max-w-[680px] flex-col gap-2.5">
                        {item.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-[1.7] text-slate-300/90"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300/80"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {item.mainTech.map((tech) => (
                        <span key={tech} className="chip text-[10px] sm:text-[11px]">
                          {tech}
                        </span>
                      ))}
                    </div>
                    {("evidence" in item && item.evidence && item.evidence.length > 0) ? (
                      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                        {item.evidence.map((ev) => (
                          <figure
                            key={ev.src}
                            className="max-w-[160px] overflow-hidden rounded-lg border border-slate-800 bg-slate-900/60"
                          >
                            <button
                              type="button"
                              onClick={() => setPreview(ev)}
                              aria-label={`Perbesar: ${ev.alt}`}
                              className="block w-full transition-transform duration-300 hover:scale-[1.02]"
                            >
                              <div className="relative aspect-square w-full">
                                <Image
                                  src={ev.src}
                                  alt={ev.alt}
                                  fill
                                  sizes="(max-width: 640px) 50vw, 160px"
                                  className="object-cover"
                                  loading="lazy"
                                />
                              </div>
                            </button>
                            <figcaption className="px-2 py-1.5 text-[11px] leading-relaxed text-slate-400">
                              {ev.alt}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <p
            aria-hidden="true"
            className="font-display mt-7 ml-[18px] sm:ml-[34px] text-base sm:text-lg text-slate-500 italic"
          >
            — {experience.endNote}{" "}
            <span className="text-emerald-300">{experience.endAccent}</span>
          </p>
        </div>

        {/* Navigasi antar halaman */}
        <Reveal className="mt-14 sm:mt-20 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-3.5 [&>div]:w-full sm:[&>div]:w-auto [&_a]:w-full sm:[&_a]:w-auto [&_a]:justify-center">
          <Magnet>
            <ButtonLink href="#projects" size="lg">
              <FolderOpen className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>{experience.pageProjects}</span>
            </ButtonLink>
          </Magnet>
          <Magnet>
            <ButtonLink
              href={`mailto:${shared.email}`}
              variant="secondary"
              size="lg"
            >
              <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>{experience.pageContact}</span>
            </ButtonLink>
          </Magnet>
        </Reveal>
      </div>

      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={preview.alt}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur"
          onClick={() => setPreview(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreview(null)}
              aria-label="Tutup"
              className="absolute top-3 right-3 z-[2] flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-950/90 text-slate-300 transition-colors hover:border-emerald-300/60 hover:text-emerald-300"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="relative h-[80vh] w-full">
              <Image
                src={preview.src}
                alt={preview.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-center text-sm text-slate-300">
              {preview.alt}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
