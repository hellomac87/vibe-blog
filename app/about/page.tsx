import type { Metadata } from "next";

export const metadata: Metadata = { title: "소개" };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">소개</h1>
      <p className="mt-4 opacity-80">
        안녕하세요. 개발과 일상을 기록하는 블로그입니다. 이 내용은
        app/about/page.tsx에서 수정하세요.
      </p>

      <h2 className="mt-10 text-xl font-semibold">프로젝트</h2>
      <ul className="mt-4 space-y-3">
        <li className="rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">
          <h3 className="font-semibold">프로젝트 이름</h3>
          <p className="mt-1 text-sm opacity-70">프로젝트 설명을 적어주세요.</p>
        </li>
      </ul>
    </section>
  );
}
