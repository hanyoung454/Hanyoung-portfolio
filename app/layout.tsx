import { siteUrl } from "./site-url";
import "@fontsource-variable/geist";
import "./style.css";
export const metadata = {
  title: "이한영 | HANYOUNG LEE",
  description: "세종대학교 인공지능학과 이한영의 AI 프로젝트 포트폴리오",
  openGraph: { images: ["/bike.png"] },
  metadataBase: new URL(siteUrl),
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
