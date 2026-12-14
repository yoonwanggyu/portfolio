import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  Calendar,
  Cpu,
  Github,
  Globe,
  GraduationCap,
  ImageIcon,
  Mail,
  Percent,
  Sparkles,
  Terminal,
  Trophy,
  Users,
  Workflow,
} from "lucide-react";
import { profile, skillGroups } from "@/data/profile";
import {
  activities,
  awards,
  certifications,
  educations,
} from "@/data/background";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { researches } from "@/data/research";
import { getFolderAssets, getProfileImage } from "@/lib/assets";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { TopNavbar } from "@/components/TopNavbar";
import { HeroSection } from "@/components/HeroSection";
import { PrinciplesSection } from "@/components/PrinciplesSection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { StackingProjectCards } from "@/components/StackingProjectCards";
import { CopyEmailButton } from "@/components/CopyEmailButton";

const SKILL_ICONS = [Cpu, Workflow, Terminal];

export default function HomePage() {
  const profileImage = getProfileImage();

  const languageCerts = certifications.filter((c) => c.category === "어학");
  const licenseCerts = certifications.filter((c) => c.category === "자격");

  const projectCards = projects.map((item) => ({
    item,
    thumbnail: getFolderAssets(item.assetFolder).thumbnail,
  }));

  const researchCards = researches.map((item) => ({
    item,
    thumbnail: getFolderAssets(item.assetFolder).thumbnail,
  }));

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6F4EB] text-[#1F2D3A] dark:bg-[#0f1114] dark:text-[#eceee9]">
      <ScrollProgressBar />

      {/* ==============================================================
          1. 상단 네비게이션 (tamalsen.dev 스타일: 01 // home ...)
      ============================================================== */}
      <TopNavbar />

      <main>
        {/* ============================================================
            2. 표지 페이지 (maylee23 스타일: 풀스크린 + 목걸이 사원증)
        ============================================================ */}
        <HeroSection profileImage={profileImage} />

        {/* ============================================================
            3. Engineering Principles ("How I build AI" 가로 3개 포스터)
        ============================================================ */}
        <PrinciplesSection />

        {/* ============================================================
            4. Profile (학력 · 수상 · 어학 · 자격증 · 대외활동 Bento Grid)
        ============================================================ */}
        <section
          id="credentials"
          className="scroll-mt-20 border-t border-[#e5e3d8] bg-[#F6F6F1] py-20 sm:py-28 dark:border-[#232730] dark:bg-[#12151a]"
        >
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <ScrollReveal>
              <div className="mb-12 flex flex-col gap-2.5 sm:mb-14">
                <p className="font-mono-code text-[17px] font-bold text-[#4682A9] dark:text-[#749BC2]">
                  // Background
                </p>
                <h2 className="font-serif-display text-[36px] leading-[1.15] font-bold tracking-[-0.03em] text-[#1F2D3A] sm:text-[50px] dark:text-white">
                  Profile
                </h2>
                <p className="mt-1 max-w-2xl text-[17.5px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
                  {profile.profileSubtitle}
                </p>
              </div>
            </ScrollReveal>

            {/* 12컬럼 모던 Bento Grid */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* [1] 학력 (Education) — 좌측 7칸 */}
              <ScrollReveal delay={40} className="lg:col-span-7">
                <div className="flex h-full flex-col rounded-[24px] border border-[#e0dfd6] bg-white p-6 shadow-[0_12px_30px_-24px_rgba(31,45,58,0.2)] sm:p-7 dark:border-[#262a32] dark:bg-[#171a1f]">
                  <div className="flex items-center justify-between border-b border-[#efeee8] pb-4 dark:border-[#262a32]">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e8f2f8] text-[#4682A9] dark:bg-[#1e2c3a] dark:text-[#749BC2]">
                        <GraduationCap className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono-code text-[13px] font-semibold tracking-wider text-[#7c8790] uppercase">
                          Education
                        </p>
                        <h3 className="text-[19px] font-extrabold text-[#1F2D3A] dark:text-white">
                          학력
                        </h3>
                      </div>
                    </div>
                  </div>

                  <ol className="relative mt-6 space-y-6 border-l-2 border-[#e4edf3] pl-6 dark:border-[#2a3342]">
                    {educations.map((edu, idx) => {
                      const isPrimary = idx === 0;
                      return (
                        <li key={idx} className="relative">
                          <span
                            aria-hidden="true"
                            className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white dark:border-[#171a1f] ${
                              isPrimary
                                ? "bg-[#4682A9] ring-4 ring-[#4682A9]/20 dark:bg-[#749BC2]"
                                : "bg-[#b8c4cc] dark:bg-[#495260]"
                            }`}
                          />
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-baseline gap-2">
                              <span className="text-[18px] font-extrabold text-[#1F2D3A] dark:text-white">
                                {edu.school}
                              </span>
                              <span className="text-[16.5px] font-semibold text-[#4b5863] dark:text-[#c9ccd1]">
                                {edu.major}
                              </span>
                            </div>
                            <span className="font-mono-code text-[14px] font-medium text-[#7c8790]">
                              {edu.period}
                            </span>
                          </div>
                          {edu.note && (
                            <span className="mt-2 inline-block rounded-full bg-[#e8f2f8] px-3 py-0.5 text-[13.5px] font-semibold text-[#2d6285] dark:bg-[#1e2c3a] dark:text-[#9fc5e2]">
                              {edu.note}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </ScrollReveal>

              {/* [2] 수상 (Awards) — 우측 5칸 */}
              <ScrollReveal delay={90} className="lg:col-span-5">
                <div className="flex h-full flex-col rounded-[24px] border border-[#e0dfd6] bg-white p-6 shadow-[0_12px_30px_-24px_rgba(31,45,58,0.2)] sm:p-7 dark:border-[#262a32] dark:bg-[#171a1f]">
                  <div className="flex items-center justify-between border-b border-[#efeee8] pb-4 dark:border-[#262a32]">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fdf3d7] text-[#b07b10] dark:bg-[#332a14] dark:text-[#f5c85c]">
                        <Trophy className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono-code text-[13px] font-semibold tracking-wider text-[#7c8790] uppercase">
                          Awards
                        </p>
                        <h3 className="text-[19px] font-extrabold text-[#1F2D3A] dark:text-white">
                          수상
                        </h3>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#fdf3d7] px-2.5 py-0.5 font-mono-code text-[14px] font-bold text-[#9a6a00] dark:bg-[#332a14] dark:text-[#f5c85c]">
                      {awards.length}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-1 flex-col gap-3.5">
                    {awards.map((award, idx) => (
                      <div
                        key={idx}
                        className="flex flex-1 flex-col justify-between rounded-[16px] border border-[#f0e4bf] bg-[#fffcf2] p-4 transition hover:border-[#dfb95d] dark:border-[#3b3118] dark:bg-[#1e1b14]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#a37008] dark:text-[#f5c85c]">
                              <Award className="h-3.5 w-3.5" />
                              {award.issuer ?? "수상"}
                            </span>
                            <span className="font-mono-code text-[13.5px] font-medium text-[#8a7d5e] dark:text-[#9aa0a8]">
                              {award.date}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[17px] leading-snug font-extrabold text-[#1F2D3A] dark:text-white">
                            {award.title}
                          </p>
                        </div>
                        {award.description && (
                          <p className="mt-2 text-[14px] leading-relaxed text-[#5E6B76] dark:text-[#a3a8ae]">
                            {award.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* [3] 어학 & 자격증 (Language & Certifications) — 좌측 5칸 */}
              <ScrollReveal delay={120} className="lg:col-span-5">
                <div className="flex h-full flex-col rounded-[24px] border border-[#e0dfd6] bg-white p-6 shadow-[0_12px_30px_-24px_rgba(31,45,58,0.2)] sm:p-7 dark:border-[#262a32] dark:bg-[#171a1f]">
                  <div className="flex items-center gap-2.5 border-b border-[#efeee8] pb-4 dark:border-[#262a32]">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e8f2f8] text-[#4682A9] dark:bg-[#1e2c3a] dark:text-[#749BC2]">
                      <BadgeCheck className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono-code text-[13px] font-semibold tracking-wider text-[#7c8790] uppercase">
                        Language &amp; Certifications
                      </p>
                      <h3 className="text-[19px] font-extrabold text-[#1F2D3A] dark:text-white">
                        어학 · 자격증
                      </h3>
                    </div>
                  </div>

                  {/* 어학 하이라이트 박스 */}
                  <div className="mt-5 space-y-3">
                    {languageCerts.map((lang, idx) => {
                      const parts = lang.title.split(" ");
                      const testName = parts[0] ?? lang.title;
                      const score = parts.slice(1).join(" ");
                      return (
                        <div
                          key={idx}
                          className="flex items-center justify-between rounded-[16px] border border-[#d6e6f0] bg-[#f2f8fc] px-5 py-4 dark:border-[#26344d] dark:bg-[#151c29]"
                        >
                          <div>
                            <span className="inline-flex items-center gap-1 font-mono-code text-[13px] font-semibold text-[#4682A9] uppercase dark:text-[#749BC2]">
                              <Globe className="h-3.5 w-3.5" />
                              Language
                            </span>
                            <p className="mt-0.5 text-[18px] font-extrabold text-[#1F2D3A] dark:text-white">
                              {testName}
                            </p>
                            <p className="font-mono-code text-[13.5px] text-[#6E7A84]">
                              {lang.date}
                            </p>
                          </div>
                          {score && (
                            <p className="font-mono-code text-[36px] leading-none font-extrabold tracking-tight text-[#4682A9] dark:text-[#749BC2]">
                              {score}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* 자격증 2열 미니 타일 */}
                  <div className="mt-3.5 grid grid-cols-2 gap-3">
                    {licenseCerts.map((cert, idx) => {
                      const shortCode = cert.title.split(" ")[0];
                      const subDesc = cert.title.includes("(")
                        ? cert.title.slice(
                            cert.title.indexOf("(") + 1,
                            cert.title.lastIndexOf(")")
                          )
                        : cert.note;
                      return (
                        <div
                          key={idx}
                          className="rounded-[16px] border border-[#e6e5dd] bg-[#f9f8f4] p-4 transition hover:border-[#4682A9]/60 dark:border-[#282d36] dark:bg-[#12151a]"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="rounded-md bg-[#1F2D3A] px-2 py-0.5 font-mono-code text-[13px] font-bold text-white dark:bg-[#4682A9]">
                              자격
                            </span>
                            <span className="font-mono-code text-[13px] text-[#7c8790]">
                              {cert.date}
                            </span>
                          </div>
                          <p className="mt-2.5 text-[20px] font-extrabold tracking-tight text-[#1F2D3A] dark:text-white">
                            {shortCode}
                          </p>
                          {subDesc && (
                            <p className="mt-0.5 text-[13.5px] text-[#5E6B76] dark:text-[#9aa0a8]">
                              {subDesc}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>

              {/* [4] 대외활동 (Activities) — 우측 7칸 */}
              <ScrollReveal delay={160} className="lg:col-span-7">
                <div className="flex h-full flex-col rounded-[24px] border border-[#e0dfd6] bg-white p-6 shadow-[0_12px_30px_-24px_rgba(31,45,58,0.2)] sm:p-7 dark:border-[#262a32] dark:bg-[#171a1f]">
                  <div className="flex items-center justify-between border-b border-[#efeee8] pb-4 dark:border-[#262a32]">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e8f2f8] text-[#4682A9] dark:bg-[#1e2c3a] dark:text-[#749BC2]">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono-code text-[13px] font-semibold tracking-wider text-[#7c8790] uppercase">
                          Activities
                        </p>
                        <h3 className="text-[19px] font-extrabold text-[#1F2D3A] dark:text-white">
                          대외활동
                        </h3>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#f1f0e8] px-2.5 py-0.5 font-mono-code text-[14px] font-bold text-[#5E6B76] dark:bg-[#22262e] dark:text-[#9aa0a8]">
                      {activities.length}
                    </span>
                  </div>

                  <div className="mt-5 grid flex-1 grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {activities.map((act, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col justify-between rounded-[16px] border border-[#e6e5dd] bg-[#f9f8f4] p-4 transition hover:-translate-y-0.5 hover:border-[#4682A9]/60 hover:bg-white dark:border-[#282d36] dark:bg-[#12151a] dark:hover:border-[#749BC2]/50"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
                            0{idx + 1}
                          </span>
                          <span className="font-mono-code text-[13.5px] text-[#7c8790]">
                            {act.period}
                          </span>
                        </div>
                        <p className="mt-3 text-[17px] leading-snug font-bold text-[#1F2D3A] dark:text-[#eceee9]">
                          {act.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ============================================================
            5. Skills (Profile 양식과 100% 통일된 왼쪽 정렬 헤더 + 화이트 라운드 카드)
        ============================================================ */}
        <section
          id="skills"
          className="scroll-mt-20 border-t border-[#e5e3d8] bg-[#F6F4EB] py-20 sm:py-28 dark:border-[#232730] dark:bg-[#0f1114]"
        >
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <ScrollReveal>
              <div className="mb-12 flex flex-col gap-2.5 sm:mb-14">
                <p className="font-mono-code text-[17px] font-bold text-[#4682A9] dark:text-[#749BC2]">
                  // Core Skills
                </p>
                <h2 className="font-serif-display text-[36px] leading-[1.15] font-bold tracking-[-0.03em] text-[#1F2D3A] sm:text-[50px] dark:text-white">
                  Skills
                </h2>
                <p className="mt-1 max-w-2xl text-[17.5px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
                  {profile.skillsSubtitle}
                </p>
              </div>
            </ScrollReveal>

            <div className="grid gap-5">
              {skillGroups.map((group, idx) => {
                const Icon = SKILL_ICONS[idx % SKILL_ICONS.length];
                return (
                  <ScrollReveal key={group.category} delay={idx * 80}>
                    <div className="rounded-[24px] border border-[#e0dfd6] bg-white p-6 shadow-[0_12px_30px_-24px_rgba(31,45,58,0.2)] transition duration-200 hover:border-[#4682A9]/60 sm:p-7 dark:border-[#262a32] dark:bg-[#171a1f] dark:hover:border-[#749BC2]/50">
                      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                        {/* 왼쪽 카테고리 헤더 (Profile 카드와 동일한 아이콘 뱃지 양식) */}
                        <div className="lg:col-span-5">
                          <div className="flex items-start gap-3">
                            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e8f2f8] text-[#4682A9] dark:bg-[#1e2c3a] dark:text-[#749BC2]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="font-mono-code text-[13px] font-semibold tracking-wider text-[#4682A9] uppercase dark:text-[#749BC2]">
                                Category {group.number}
                              </p>
                              <h3 className="mt-0.5 text-[19.5px] font-extrabold tracking-tight text-[#1F2D3A] dark:text-white">
                                {group.category}
                              </h3>
                              <p className="mt-1.5 text-[15px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
                                {group.description}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* 오른쪽 기술 스택 칩 */}
                        <div className="flex flex-wrap gap-2 border-t border-[#efeee8] pt-4 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7 dark:border-[#262a32]">
                          {group.items.map((skill) => (
                            <span
                              key={skill}
                              className="inline-block rounded-xl border border-[#e6e5dd] bg-[#f9f8f4] px-3.5 py-2 text-[15.5px] font-semibold whitespace-nowrap text-[#1F2D3A] transition hover:border-[#4682A9] hover:bg-[#e8f2f8] hover:text-[#2d6285] dark:border-[#282d36] dark:bg-[#12151a] dark:text-[#eceee9] dark:hover:border-[#749BC2] dark:hover:bg-[#1e2c3a]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            6. Experience (Profile 양식 헤더 통일 + 다크 타임라인 밴드)
        ============================================================ */}
        <section
          id="experience"
          className="scroll-mt-20 bg-[#111318] py-20 text-[#eceee9] sm:py-28"
        >
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <ScrollReveal>
              <div className="mb-12 flex flex-col gap-2.5 sm:mb-14">
                <p className="font-mono-code text-[17px] font-bold text-[#749BC2]">
                  // Career &amp; Lab
                </p>
                <h2 className="font-serif-display text-[36px] leading-[1.15] font-bold tracking-[-0.03em] text-white sm:text-[50px]">
                  Experience
                </h2>
                <p className="mt-1 max-w-2xl text-[17.5px] leading-relaxed text-[#9aa0a8]">
                  {profile.experienceSubtitle}
                </p>
              </div>
            </ScrollReveal>

            <div className="relative grid gap-5 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-[2px] before:bg-[#2a313c] before:content-['']">
              {experiences.map((exp, idx) => {
                const isCurrent = idx === 0;
                return (
                  <ScrollReveal key={exp.slug} delay={idx * 110}>
                    <div className="relative pl-11">
                      <span
                        aria-hidden="true"
                        className={`absolute top-7 left-[4px] h-[16px] w-[16px] rounded-full border-2 ${
                          isCurrent
                            ? "border-[#749BC2] bg-[#4682A9] shadow-[0_0_0_6px_rgba(70,130,169,0.28)]"
                            : "border-[#6e7987] bg-[#111318]"
                        }`}
                      />

                      <Link
                        href={exp.detailHref ?? `/experience/${exp.slug}`}
                        className={`group block rounded-[24px] border bg-[#171b22] p-6 transition duration-200 hover:-translate-y-0.5 hover:bg-[#1c212a] sm:p-7 ${
                          isCurrent
                            ? "border-[#4682A9]/75 shadow-[0_14px_38px_-22px_rgba(70,130,169,0.45)]"
                            : "border-[#282e38] hover:border-[#749BC2]/60"
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-[22px] font-extrabold text-white transition group-hover:text-[#91C8E4]">
                              {exp.title}
                            </h3>
                            {exp.badge && (
                              <span className="rounded-full bg-[#e8f2f8]/12 px-3 py-0.5 text-[13.5px] font-semibold text-[#91C8E4] ring-1 ring-[#749BC2]/30">
                                {exp.badge}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 font-mono-code text-[15.5px] font-semibold whitespace-nowrap text-[#749BC2]">
                            {exp.period.includes("현재") ? (
                              <>
                                <span>{exp.period.replace("현재", "").trim()}</span>
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22c55e]/40 bg-[#22c55e]/12 px-3 py-0.5 font-sans text-[14px] font-bold text-[#4ade80]">
                                  <span className="available-glow h-[8px] w-[8px] shrink-0 rounded-full bg-[#22c55e]" />
                                  현재
                                </span>
                              </>
                            ) : (
                              <span>{exp.period}</span>
                            )}
                          </div>
                        </div>

                        {exp.roleTitle && (
                          <p className="mt-1 text-[16.5px] font-semibold text-[#d0d6dd]">
                            {exp.roleTitle}
                          </p>
                        )}

                        <p className="mt-2.5 text-[16.5px] leading-relaxed text-[#9aa0a8]">
                          {exp.subtitle}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#242a34] pt-4">
                          <ul className="flex flex-wrap gap-1.5">
                            {exp.techStack.map((tech) => (
                              <li
                                key={tech}
                                className="rounded-lg border border-[#2a313c] bg-[#12161c] px-3 py-1 text-[14px] font-medium text-[#c9d0d8]"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>

                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#4682A9]/20 px-4 py-1.5 text-[14px] font-bold text-[#91C8E4] transition group-hover:bg-[#4682A9] group-hover:text-white">
                            Details 보기
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                      </Link>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            7. Projects (Profile 양식 헤더 통일 + cydstumpel.nl 파일 접힘 스택 카드)
        ============================================================ */}
        <section
          id="projects"
          className="scroll-mt-20 border-t border-[#e5e3d8] bg-[#F6F4EB] py-20 sm:py-28 dark:border-[#232730] dark:bg-[#0f1114]"
        >
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <ScrollReveal>
              <div className="mb-12 flex flex-col gap-2.5 sm:mb-14">
                <p className="font-mono-code text-[17px] font-bold text-[#4682A9] dark:text-[#749BC2]">
                  // Selected Works
                </p>
                <h2 className="font-serif-display text-[36px] leading-[1.15] font-bold tracking-[-0.03em] text-[#1F2D3A] sm:text-[50px] dark:text-white">
                  Projects
                </h2>
                <p className="mt-1 max-w-2xl text-[17.5px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
                  {profile.projectsSubtitle}
                </p>
              </div>
            </ScrollReveal>

            <StackingProjectCards entries={projectCards} />
          </div>
        </section>

        {/* ============================================================
            8. Research (Profile 양식 헤더 + 화이트 라운드 카드 통일)
        ============================================================ */}
        <section
          id="research"
          className="scroll-mt-20 border-t border-[#e5e3d8] bg-[#F6F6F1] py-20 sm:py-28 dark:border-[#232730] dark:bg-[#12151a]"
        >
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <ScrollReveal>
              <div className="mb-12 flex flex-col gap-2.5 sm:mb-14">
                <p className="font-mono-code text-[17px] font-bold text-[#4682A9] dark:text-[#749BC2]">
                  // Publications &amp; Posters
                </p>
                <h2 className="font-serif-display text-[36px] leading-[1.15] font-bold tracking-[-0.03em] text-[#1F2D3A] sm:text-[50px] dark:text-white">
                  Research
                </h2>
                <p className="mt-1 max-w-2xl text-[17.5px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
                  {profile.researchSubtitle}
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {researchCards.map(({ item, thumbnail }, idx) => {
                const detailHref = `/research/${item.slug}`;
                const hasAward = Boolean(item.awardRibbon);
                return (
                  <ScrollReveal key={item.slug} delay={idx * 100}>
                    <article
                      className={`group flex h-full flex-col overflow-hidden rounded-[24px] transition duration-300 hover:-translate-y-1 ${
                        hasAward
                          ? "border-[1.5px] border-[#e7c46a] bg-[#FBFAF4] shadow-[0_24px_50px_-30px_rgba(140,100,10,0.45)] hover:shadow-[0_28px_56px_-26px_rgba(140,100,10,0.55)] dark:border-[#b58f32]/80 dark:bg-[#1b1914]"
                          : "border border-[#e0dfd6] bg-white shadow-[0_12px_30px_-24px_rgba(31,45,58,0.2)] hover:border-[#4682A9]/60 hover:shadow-[0_24px_46px_-22px_rgba(31,45,58,0.3)] dark:border-[#262a32] dark:bg-[#171a1f]"
                      }`}
                    >
                      <Link
                        href={detailHref}
                        className="relative block aspect-[16/9] overflow-hidden border-b border-[#efeee8] bg-[#f1f0e8] dark:border-[#262a32] dark:bg-[#12151a]"
                      >
                        {thumbnail ? (
                          <img
                            src={thumbnail}
                            alt={`${item.title} 썸네일`}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <ImageIcon className="h-6 w-6 text-zinc-400" />
                          </div>
                        )}
                      </Link>

                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                        <div>
                          {(item.awardRibbon || (item.badges && item.badges.length > 0)) && (
                            <div className="mb-3 flex flex-wrap items-center gap-2">
                              {item.awardRibbon && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#fff1c2] to-[#f5d98a] px-3 py-1 text-[13.5px] font-extrabold text-[#7a5200] shadow-xs">
                                  <Trophy className="h-3.5 w-3.5" />
                                  {item.awardRibbon.pillText}
                                </span>
                              )}
                              {item.badges?.map((b) => (
                                <span
                                  key={b}
                                  className="rounded-full bg-[#e8f2f8] px-3 py-1 text-[13.5px] font-bold text-[#2d6285] dark:bg-[#1e2c3a] dark:text-[#91C8E4]"
                                >
                                  {b}
                                </span>
                              ))}
                            </div>
                          )}
                          <Link href={detailHref} className="block">
                            <h3 className="text-[22px] font-extrabold tracking-tight text-[#1F2D3A] transition group-hover:text-[#4682A9] dark:text-white dark:group-hover:text-[#749BC2]">
                              {item.title}
                            </h3>
                          </Link>
                          <p className="mt-2 text-[16px] leading-relaxed text-[#5E6B76] dark:text-[#a3a8ae]">
                            {item.subtitle}
                          </p>

                          <dl className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-3.5 text-[14px] dark:border-[#282d36] dark:bg-[#12151a]">
                            <div>
                              <dt className="flex items-center gap-1 text-[12.5px] text-[#7c8790]">
                                <Calendar className="h-3.5 w-3.5" />
                                기간
                              </dt>
                              <dd className="mt-0.5 font-semibold text-[#1F2D3A] dark:text-[#eceee9]">
                                {item.period}
                              </dd>
                            </div>
                            <div>
                              <dt className="flex items-center gap-1 text-[12.5px] text-[#7c8790]">
                                <Users className="h-3.5 w-3.5" />
                                인원
                              </dt>
                              <dd className="mt-0.5 font-semibold text-[#1F2D3A] dark:text-[#eceee9]">
                                {item.team}
                              </dd>
                            </div>
                            <div>
                              <dt className="flex items-center gap-1 text-[12.5px] text-[#7c8790]">
                                <Percent className="h-3.5 w-3.5" />
                                기여도
                              </dt>
                              <dd className="mt-0.5 font-bold text-[#4682A9] dark:text-[#749BC2]">
                                {item.contribution}
                              </dd>
                            </div>
                          </dl>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {item.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-lg border border-[#e6e5dd] bg-[#f9f8f4] px-3 py-1 text-[13.5px] font-medium text-[#34414C] dark:border-[#282d36] dark:bg-[#12151a] dark:text-[#d0d4da]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-[#efeee8] pt-4 dark:border-[#262a32]">
                          <Link
                            href={detailHref}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#1F2D3A] px-4.5 py-2 text-[14px] font-bold text-white transition hover:bg-[#4682A9] dark:bg-[#eceee9] dark:text-[#0f1114] dark:hover:bg-[#749BC2]"
                          >
                            Details &amp; PDF
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>

                          {item.githubUrl && (
                            <a
                              href={item.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5E6B76] transition hover:text-[#1F2D3A] dark:text-[#9aa0a8] dark:hover:text-white"
                            >
                              <Github className="h-4 w-4" />
                              GitHub
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            9. Contact (스틸블루 포인트로 톤 통일된 다크 콘택트 밴드)
        ============================================================ */}
        <section
          id="contact"
          className="scroll-mt-20 bg-[#111318] py-24 text-[#eceee9]"
        >
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <ScrollReveal>
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
                <div>
                  <p className="font-mono-code text-[17px] font-bold text-[#749BC2]">
                    // Contact
                  </p>
                  <h2 className="font-serif-display mt-2.5 text-[36px] leading-[1.18] font-bold tracking-[-0.03em] text-white sm:text-[50px]">
                    Let&apos;s build AI systems
                    <br />
                    that <span className="text-[#91C8E4] italic">truly work.</span>
                  </h2>
                  <p className="mt-4 max-w-xl text-[17.5px] leading-relaxed text-[#9aa0a8]">
                    {profile.contactSubtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#4682A9] px-6 py-3 text-[16px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#3a7094]"
                  >
                    <Mail className="h-4 w-4" />
                    {profile.contact.email}
                  </a>

                  <CopyEmailButton email={profile.contact.email} />

                  <a
                    href={profile.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#2a313c] bg-[#171b22] px-5 py-3 text-[16px] font-semibold text-[#eceee9] transition hover:-translate-y-0.5 hover:border-[#749BC2]"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>

                  <a
                    href={profile.contact.blog}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#2a313c] bg-[#171b22] px-5 py-3 text-[16px] font-semibold text-[#eceee9] transition hover:-translate-y-0.5 hover:border-[#749BC2]"
                  >
                    <BookOpen className="h-4 w-4" />
                    Tech Blog
                  </a>
                </div>
              </div>

              <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#232730] pt-6 text-[14px] text-[#7b8490]">
                <span>
                  © {new Date().getFullYear()} {profile.nameKo} ({profile.nameEn}). All rights reserved.
                </span>
                <span className="font-mono-code">
                  {profile.contact.phone} · {profile.contact.email}
                </span>
              </footer>
            </ScrollReveal>
          </div>
        </section>
      </main>
    </div>
  );
}
