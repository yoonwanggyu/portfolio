"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Maximize2, Play, Volume2, VolumeX, X } from "lucide-react";

interface DemoVideoPlayerProps {
  videoSrc: string;
  poster?: string | null;
  title: string;
}

/**
 * 시연 영상이 있는 프로젝트 세부 페이지 전용 컴포넌트:
 * 1) 페이지 진입 시 전체 화면 시네마 모드로 시연 영상 자동 재생
 *    - 재생 바 조작(원하는 지점 이동), 음소거/소리 켜기, ESC·닫기 버튼으로 언제든 종료 가능
 *    - 영상 종료 시 자연스럽게 페이드아웃되며 세부 페이지 노출
 * 2) 세부 페이지 상단 대표 영역에도 시연 영상 플레이어를 유지해 언제든 다시 재생/탐색 가능
 */
export function DemoVideoPlayer({
  videoSrc,
  poster,
  title,
}: DemoVideoPlayerProps) {
  const [showOverlay, setShowOverlay] = useState(true);
  const [closing, setClosing] = useState(false);
  const [muted, setMuted] = useState(true);

  const overlayVideoRef = useRef<HTMLVideoElement>(null);
  const inlineVideoRef = useRef<HTMLVideoElement>(null);

  const closeOverlay = useCallback(() => {
    if (closing) return;
    setClosing(true);
    if (overlayVideoRef.current) {
      overlayVideoRef.current.pause();
    }
    window.setTimeout(() => {
      setShowOverlay(false);
      setClosing(false);
    }, 320);
  }, [closing]);

  const reopenOverlay = () => {
    if (inlineVideoRef.current) {
      inlineVideoRef.current.pause();
    }
    setClosing(false);
    setShowOverlay(true);
  };

  // 오버레이가 열려 있을 때 배경 스크롤 잠금 & ESC 키로 닫기 지원
  useEffect(() => {
    if (!showOverlay) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeOverlay();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    // 자동 재생 시도 (브라우저 정책에 따라 muted 상태로 시작)
    const videoEl = overlayVideoRef.current;
    if (videoEl) {
      videoEl.currentTime = 0;
      videoEl.play().catch(() => {
        // 자동 재생이 차단된 경우에도 기본 컨트롤로 바로 재생 가능
      });
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showOverlay, closeOverlay]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (overlayVideoRef.current) {
      overlayVideoRef.current.muted = next;
    }
  };

  return (
    <>
      {/* =================================================================
          1. 진입 시 전체 화면 시연 영상 시네마 오버레이
      ================================================================= */}
      {showOverlay && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} 시연 영상`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeOverlay();
          }}
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0b0e14]/94 p-4 backdrop-blur-md transition-opacity duration-300 sm:p-8 ${
            closing ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="flex w-full max-w-[1120px] flex-col gap-3">
            {/* 상단 컨트롤 바 */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4682A9]/25 px-3 py-1 font-mono-code text-[12px] font-bold text-[#91C8E4] ring-1 ring-[#749BC2]/40">
                  <Play className="h-3 w-3 fill-current" />
                  DEMO VIDEO
                </span>
                <p className="text-[16px] font-extrabold text-white sm:text-[18px]">
                  {title} 시연 영상
                </p>
                <span className="hidden text-[13px] text-[#9aa0a8] md:inline">
                  영상이 끝나면 상세 페이지로 자동 전환됩니다
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[13.5px] font-semibold text-white transition hover:bg-white/20"
                >
                  {muted ? (
                    <>
                      <VolumeX className="h-4 w-4 text-[#91C8E4]" />
                      소리 켜기
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4 text-[#91C8E4]" />
                      음소거
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={closeOverlay}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[13.5px] font-bold text-[#111318] transition hover:bg-[#e8f2f8]"
                >
                  상세 페이지 보기
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 전체 화면 시연 비디오 (기본 재생 바 포함 — 원하는 구간 이동·일시정지·전체화면 가능) */}
            <div className="overflow-hidden rounded-[22px] border border-white/15 bg-black shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)]">
              <video
                ref={overlayVideoRef}
                src={videoSrc}
                poster={poster ?? undefined}
                controls
                autoPlay
                muted={muted}
                playsInline
                onEnded={closeOverlay}
                className="max-h-[78vh] w-full bg-black object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          2. 세부 페이지 상단 대표 미디어 영역 (언제든 다시 재생 / 구간 탐색 가능)
      ================================================================= */}
      <div className="fu fu-d1 mt-8 overflow-hidden rounded-[24px] border border-[#dcdcd4] bg-white shadow-[0_18px_40px_-26px_rgba(31,45,58,0.3)] dark:border-[#2a2e35] dark:bg-[#171a1f]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ecece4] bg-[#faf9f5] px-5 py-3 dark:border-[#262a32] dark:bg-[#12151a]">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e3eff6] px-2.5 py-0.5 font-mono-code text-[12px] font-bold text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
              <Play className="h-3 w-3 fill-current" />
              DEMO VIDEO
            </span>
            <span className="text-[14px] font-bold text-[#1F2D3A] dark:text-white">
              {title} 실제 시연 영상
            </span>
          </div>

          <button
            type="button"
            onClick={reopenOverlay}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#c8dfec] bg-white px-3.5 py-1 text-[13px] font-bold text-[#2d6285] transition hover:border-[#4682A9] hover:bg-[#eef6fb] dark:border-[#283c52] dark:bg-[#171a1f] dark:text-[#91C8E4]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            전체 화면으로 다시 보기
          </button>
        </div>

        <div className="bg-black">
          <video
            ref={inlineVideoRef}
            src={videoSrc}
            poster={poster ?? undefined}
            controls
            playsInline
            preload="metadata"
            className="max-h-[520px] w-full object-contain"
          />
        </div>
      </div>
    </>
  );
}
