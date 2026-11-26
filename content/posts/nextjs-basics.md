---
title: Next.js App Router 기본 구조
date: 2026-11-25
category: 개발
summary: 폴더 구조가 곧 URL이 되는 App Router의 기본을 정리합니다.
---

App Router에서는 `app` 폴더 안의 폴더 구조가 그대로 URL이 됩니다.

## 예시

```tsx
// app/about/page.tsx -> /about
export default function AboutPage() {
  return <h1>소개</h1>;
}
```

## 정리

| 파일 | 역할 |
| --- | --- |
| `page.tsx` | 해당 경로의 화면 |
| `layout.tsx` | 하위 페이지 공통 레이아웃 |
