import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `${profile.nameKo} (${profile.nameEn}) | ${profile.role} Portfolio`,
  description: `${profile.heroHighlightSentence} ${profile.heroLeadParagraph}`,
  openGraph: {
    title: `${profile.nameKo} | ${profile.role} Portfolio`,
    description: `${profile.heroHighlightSentence} ${profile.heroLeadParagraph}`,
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        {/* 윈도우/리눅스 환경에서 맥북 글씨 대체용 Pretendard 웹폰트 (글자 깨짐 방지) */}
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
