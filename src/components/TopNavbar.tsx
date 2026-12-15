"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { profile } from "@/data/profile";

interface NavItem {
  num: string;
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { num: "01", id: "hero", label: "home" },
  { num: "02", id: "principles", label: "principles" },
  { num: "03", id: "credentials", label: "profile" },
  { num: "04", id: "skills", label: "skills" },
  { num: "05", id: "experience", label: "experience" },
  { num: "06", id: "projects", label: "projects" },
  { num: "07", id: "research", label: "research" },
  { num: "08", id: "contact", label: "contact" },
];

export function TopNavbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollY + windowHeight >= docHeight - 60) {
        setActiveId("contact");
        return;
      }

      const offset = 180;
      let current = "hero";
      for (const item of NAV_ITEMS) {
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
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#dcdcd4] bg-[#f6f4eb]/88 shadow-[0_6px_24px_-18px_rgba(31,45,58,0.28)] backdrop-blur-md dark:border-[#2a2e35] dark:bg-[#0f1114]/88"
          : "border-b border-transparent bg-[#f6f4eb]/70 backdrop-blur-xs dark:bg-[#0f1114]/70"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1180px] items-center justify-between px-5 sm:px-8">
        {/* 왼쪽 브랜드 시그니처 */}
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="group flex items-center gap-1.5 font-mono-code text-[20px] font-bold tracking-tight text-[#1F2D3A] transition dark:text-[#eceee9]"
        >
          <span>{profile.nameEn.replace(/\s+/g, "")}</span>
          <span
            aria-hidden="true"
            className="font-sans text-[18px] leading-none font-bold whitespace-nowrap text-[#4682A9] transition-transform duration-200 group-hover:-rotate-6 dark:text-[#749BC2]"
          >
            (•᎑•)
          </span>
        </button>

        {/* 데스크톱: tamalsen.dev 스타일 번호(01) + // label 상단 네비게이션 */}
        <nav aria-label="메인 네비게이션" className="hidden items-center gap-5 lg:flex">
          <ul className="flex items-center gap-5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`group relative flex flex-col items-end font-mono-code transition-colors ${
                      isActive
                        ? "text-[#4682A9] dark:text-[#8aa4ff]"
                        : "text-[#1F2D3A]/75 hover:text-[#1F2D3A] dark:text-[#eceee9]/70 dark:hover:text-white"
                    }`}
                  >
                    <span
                      className={`text-[12px] leading-none font-semibold tracking-wider transition-colors ${
                        isActive
                          ? "text-[#4682A9] dark:text-[#8aa4ff]"
                          : "text-[#86929B] group-hover:text-[#4682A9] dark:text-zinc-500"
                      }`}
                    >
                      {item.num}
                    </span>
                    <span className="mt-0.5 text-[15px] font-semibold tracking-tight">
                      <span className="mr-1 opacity-55">//</span>
                      {item.label}
                    </span>
                    <span
                      className={`mt-1 h-[2px] w-full origin-left rounded-full bg-[#4682A9] transition-transform duration-300 dark:bg-[#8aa4ff] ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="ml-2 border-l border-[#dcdcd4] pl-4 dark:border-[#2a2e35]">
            <ThemeToggle />
          </div>
        </nav>

        {/* 모바일 메뉴 버튼 + 테마 토글 */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="메뉴 열기"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#dcdcd4] bg-white/80 text-[#1F2D3A] dark:border-[#2a2e35] dark:bg-[#171a1f] dark:text-[#eceee9]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* 모바일 드롭다운 메뉴 */}
      {mobileOpen && (
        <nav className="border-t border-[#dcdcd4] bg-[#f6f4eb] px-6 py-4 dark:border-[#2a2e35] dark:bg-[#0f1114] lg:hidden">
          <ul className="grid grid-cols-2 gap-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`flex w-full items-center gap-2 rounded-xl px-3.5 py-2.5 font-mono-code text-[14px] font-semibold transition ${
                      isActive
                        ? "bg-[#4682A9] text-white dark:bg-[#2f5bff]"
                        : "bg-white/80 text-[#1F2D3A] dark:bg-[#171a1f] dark:text-[#eceee9]"
                    }`}
                  >
                    <span className="opacity-65">{item.num}</span>
                    <span>// {item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
