"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="wrap">
      <h2>페이지를 불러오지 못했습니다.</h2>
      <button onClick={reset}>다시 시도</button>
    </main>
  );
}
