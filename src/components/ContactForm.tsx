"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";

interface ContactFormProps {
  endpoint: string;
  recipientEmail: string;
}

type SubmitStatus = "idle" | "sending" | "success" | "error";

export function ContactForm({ endpoint, recipientEmail }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honey) return; // 봇 스팸 차단

    setStatus("sending");
    try {
      const isFormSubmit = endpoint.includes("formsubmit.co");
      const payload = isFormSubmit
        ? {
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            _subject: `[포트폴리오 문의] ${name.trim()}님의 메시지`,
            _replyto: email.trim(),
            _template: "table",
            _captcha: "false",
          }
        : {
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
          };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        setStatus("error");
        return;
      }

      if (isFormSubmit) {
        const data = await res.json().catch(() => null);
        if (data && data.success === "false") {
          setStatus("error");
          return;
        }
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#232833] bg-[#161a22] p-6 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.65)] sm:p-8"
    >
      {/* 스팸 봇 차단용 숨김 필드 */}
      <input
        type="text"
        name="_honey"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-[14px] font-semibold text-[#d2d7df]"
            >
              이름
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="홍길동"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              className="w-full rounded-xl border border-[#28303d] bg-[#101319] px-4 py-3 text-[15px] text-white placeholder-[#5c6675] transition outline-none focus:border-[#749BC2] focus:ring-2 focus:ring-[#749BC2]/25"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-[14px] font-semibold text-[#d2d7df]"
            >
              이메일
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              className="w-full rounded-xl border border-[#28303d] bg-[#101319] px-4 py-3 text-[15px] text-white placeholder-[#5c6675] transition outline-none focus:border-[#749BC2] focus:ring-2 focus:ring-[#749BC2]/25"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block text-[14px] font-semibold text-[#d2d7df]"
          >
            메시지
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            placeholder="채용 제안, 프로젝트 협업, 궁금한 점 등 편하게 남겨주세요."
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            className="w-full resize-none rounded-xl border border-[#28303d] bg-[#101319] px-4 py-3 text-[15px] leading-relaxed text-white placeholder-[#5c6675] transition outline-none focus:border-[#749BC2] focus:ring-2 focus:ring-[#749BC2]/25"
          />
        </div>

        {status === "success" && (
          <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-[14px] font-medium text-emerald-300">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              메시지가 전송되었습니다! 확인 후 빠르게 답장드리겠습니다.
            </span>
          </div>
        )}

        {status === "error" && (
          <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-[14px] font-medium text-rose-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              전송 중 오류가 발생했습니다. 잠시 후 다시 시도하시거나{" "}
              <a
                href={`mailto:${recipientEmail}`}
                className="underline decoration-rose-300/70 underline-offset-2 hover:text-white"
              >
                {recipientEmail}
              </a>
              으로 직접 메일을 보내주세요.
            </span>
          </div>
        )}

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-[#7b8490]">
            작성하신 내용은{" "}
            <span className="font-mono-code text-[#91C8E4]">
              {recipientEmail}
            </span>
            으로 전달됩니다.
          </p>

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#4682A9] px-6 py-3 text-[15px] font-bold text-white shadow-[0_10px_24px_-12px_rgba(70,130,169,0.75)] transition hover:-translate-y-0.5 hover:bg-[#3a7094] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {status === "sending" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                전송 중...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                메시지 보내기
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
