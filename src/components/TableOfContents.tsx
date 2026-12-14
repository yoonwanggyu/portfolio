"use client";

import { useEffect, useState } from "react";
import { BookOpen, Github, Mail } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { profile } from "@/data/profile";

export interface TocSection {
  id: string;
  label: string;
  count?: number;
}

const SECTIONS: TocSection[] = [
  { id: "hero", label: "Top" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education & Awards" },
  { id: "experience", label: "Experience", count: 2 },
  { id: "projects", label: "Projects", count: 5 },
  { id: "research", label: "Research", count: 2 },
  { id: "contact", label: "Contact" },
];

export function TableOfContents() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [pastHero, setPastHero] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // 첫 페이지(Hero)를 55% 이상 넘어가면 모바일 상단 바 / 왼쪽 목차 활성화
      setPastHero(scrollY > windowHeight * 0.55);

      if (scrollY + windowHeight >= docHeight - 60) {
        setActiveId("contact");
        return;
      }

      const offset = 180;
      let current = "hero";

      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (scrollY + offset >= top) {
          current = section.id;
        }
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* 모바일 / 태블릿: Hero를 지나 스크롤할 때 부드럽게 내려오는 고정 목차 바 */}
      <header
        className={`fixed top-0 right-0 left-0 z-40 border-b border-zinc-200/80 bg-white/85 backdrop-blur-md transition-all duration-300 dark:border-zinc-800/80 dark:bg-zinc-950/85 lg:hidden ${
          pastHero
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2.5">
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
          >
            {profile.nameKo}
            <span className="ml-1.5 font-normal text-zinc-400">· {profile.role}</span>
          </button>
          <ThemeToggle />
        </div>
        <nav
          aria-label="섹션 목차"
          className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pb-2.5"
        >
          {SECTIONS.map((section) => {
            const isActive = activeId === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollTo(section.id)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
                  isActive
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                }`}
              >
                {section.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* 데스크톱 왼쪽 고정 노션 스타일 목차 (본문 영역 진입 시 자연스럽게 나타남) */}
      <aside className="hidden lg:block lg:w-56 lg:shrink-0">
        <div
          className={`sticky top-14 transition-all duration-500 ${
            pastHero
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-60"
          }`}
        >
          <div className="mb-7 flex items-center justify-between">
            <button
              type="button"
              onClick={() => scrollTo("hero")}
              className="text-left"
            >
              <p className="text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                {profile.nameKo}
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {profile.role}
              </p>
            </button>
            <ThemeToggle />
          </div>

          <p className="mb-3 px-3 font-mono-code text-[10px] font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            Contents
          </p>

          <nav
            aria-label="페이지 목차"
            className="relative space-y-0.5 border-l border-zinc-200 dark:border-zinc-800"
          >
            {SECTIONS.map((section) => {
              const isActive = activeId === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => scrollTo(section.id)}
                  className={`group relative flex w-full items-center justify-between py-2 pl-4 pr-2 text-left text-[13px] transition ${
                    isActive
                      ? "font-semibold text-zinc-950 dark:text-white"
                      : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                  }`}
                >
                  <span
                    className={`absolute -left-[1.5px] top-1.5 bottom-1.5 w-[2.5px] rounded-full transition-all duration-300 ${
                      isActive
                        ? "bg-amber-500 dark:bg-amber-400"
                        : "bg-transparent group-hover:bg-zinc-300 dark:group-hover:bg-zinc-700"
                    }`}
                  />
                  <span className="truncate">{section.label}</span>
                  {section.count !== undefined && (
                    <span
                      className={`ml-2 rounded-full px-1.5 py-0.5 font-mono-code text-[10px] font-medium transition ${
                        isActive
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                          : "bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-500"
                      }`}
                    >
                      {section.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 flex items-center gap-2 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.contact.blog}
              target="_blank"
              rel="noopener noreferrer"
              title="Tech Blog"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
            >
              <BookOpen className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              title="Email"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
