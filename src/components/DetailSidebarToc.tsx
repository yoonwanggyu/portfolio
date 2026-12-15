"use client";

import { useEffect, useState } from "react";

export interface DetailTocItem {
  id: string;
  num: string;
  label: string;
  isAccent?: boolean;
}

interface DetailSidebarTocProps {
  items: DetailTocItem[];
  techStack: string[];
}

export function DetailSidebarToc({ items, techStack }: DetailSidebarTocProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY + windowHeight >= docHeight - 80) {
        setActiveId(items[items.length - 1].id);
        return;
      }

      const offset = 150;
      let current = items[0].id;

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (scrollY + offset >= top) {
          current = item.id;
        }
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(id);
  };

  if (items.length === 0) return null;

  return (
    <>
      {/* 모바일 · 태블릿: 상단 가로 스크롤 목차 스트립 */}
      <nav
        aria-label="섹션 목차"
        className="mb-8 flex flex-wrap items-center gap-2 rounded-2xl border border-[#e2e1d9] bg-white/85 px-4 py-3.5 lg:hidden dark:border-[#262a32] dark:bg-[#171a1f]/85"
      >
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleClick(e, item.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13.5px] font-semibold transition ${
                isActive
                  ? "border-[#4682A9] bg-[#4682A9] text-white dark:border-[#749BC2] dark:bg-[#749BC2] dark:text-[#0f1114]"
                  : item.isAccent
                    ? "border-[#c8dfec] bg-[#eef6fb] text-[#2d6285] hover:border-[#4682A9] dark:border-[#283c52] dark:bg-[#162230] dark:text-[#91C8E4]"
                    : "border-[#e6e5dd] bg-[#F6F4EB] text-[#34414C] hover:border-[#4682A9] hover:text-[#4682A9] dark:border-[#2a2e35] dark:bg-[#12151a] dark:text-[#c9ccd1] dark:hover:border-[#749BC2] dark:hover:text-[#91C8E4]"
              }`}
            >
              <span
                className={`font-mono-code text-[12px] font-bold ${
                  isActive
                    ? "text-white/90 dark:text-[#0f1114]/80"
                    : "text-[#4682A9] dark:text-[#749BC2]"
                }`}
              >
                {item.num}
              </span>
              {item.label}
            </a>
          );
        })}
      </nav>

      {/* 데스크톱: 좌측 Sticky 목차 (CONTENTS + TECH) */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 self-start">
          <p className="mb-3 font-mono-code text-[12px] font-bold uppercase tracking-[0.08em] text-[#6E7A84] dark:text-[#8d95a0]">
            CONTENTS
          </p>

          <nav aria-label="페이지 목차" className="relative space-y-0.5">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleClick(e, item.id)}
                  className={`group flex items-baseline gap-2.5 rounded-lg px-2.5 py-2 text-[14.5px] leading-snug transition ${
                    isActive
                      ? "bg-[#e8f2f8]/80 font-bold text-[#1F2D3A] dark:bg-[#192634] dark:text-white"
                      : item.isAccent
                        ? "font-semibold text-[#2d6285] hover:bg-white/70 hover:text-[#1F2D3A] dark:text-[#91C8E4] dark:hover:bg-[#171a1f]"
                        : "font-medium text-[#5E6B76] hover:bg-white/70 hover:text-[#1F2D3A] dark:text-[#9aa0a8] dark:hover:bg-[#171a1f] dark:hover:text-white"
                  }`}
                >
                  <span
                    className={`min-w-7 shrink-0 whitespace-nowrap font-mono-code text-[12px] font-bold transition ${
                      isActive
                        ? "text-[#4682A9] dark:text-[#91C8E4]"
                        : "text-[#8a949e] group-hover:text-[#4682A9] dark:text-[#6e7784] dark:group-hover:text-[#749BC2]"
                    }`}
                  >
                    {item.num}
                  </span>
                  <span className="min-w-0 break-keep">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {techStack.length > 0 && (
            <>
              <div className="my-5 h-px bg-[#dcdcd4] dark:bg-[#262a32]" />
              <p className="mb-3 font-mono-code text-[12px] font-bold uppercase tracking-[0.08em] text-[#6E7A84] dark:text-[#8d95a0]">
                TECH
              </p>
              <div className="flex flex-wrap gap-1.5">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#dcdcd4] bg-white px-2.5 py-1 text-[12.5px] font-medium text-[#34414C] dark:border-[#2a2e35] dark:bg-[#171a1f] dark:text-[#c9ccd1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
