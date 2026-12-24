/**
 * 상세 페이지 레이아웃
 *
 * 파일 경로: src/components/common/DetailLayout.tsx
 * 목적: 프로젝트·글 상세가 공유하는 "본문 시트 + 우측 사이드바" 구조와 사이드바 블록을 제공한다.
 * 주요 기능: 2열 그리드(.detail-grid), 흰 배경 본문 시트, sticky 사이드바, 구분선이 붙는 사이드바 블록
 */

import type { ReactNode } from "react";

export function DetailLayout({
  children,
  sidebar,
}: {
  children: ReactNode;
  sidebar: ReactNode;
}) {
  return (
    <article className="detail-grid px-5 pb-24 pt-14 dt:px-12 print:p-0 print:[zoom:0.85]">
      <div className="w-full min-w-0 rounded-lg border border-rule bg-sheet px-5 py-7 dt:px-14 dt:pb-14 dt:pt-12 print:border-0 print:p-0">
        {children}
      </div>
      {/*
        원래 자리(detail:mt-10 → 본문 시작 56px + 40px = 96px)를 붙는 위치(detail:top-24 = 96px)와 같게 둔다.
        둘이 다르면 긴 글은 처음부터 96px로 밀려 내려가고, 짧은 글은 밀릴 공간이 없어 40px 위에 남는다.
      */}
      <aside className="mt-2 flex flex-col gap-6 text-[15px] detail:col-start-2 detail:mt-10 detail:w-60 detail:sticky detail:top-24 detail:self-start detail:pt-11 print:hidden">
        {sidebar}
      </aside>
    </article>
  );
}

/**
 * 사이드바의 한 블록. 상단 구분선과 오버라인 라벨을 붙인다.
 * label을 주지 않으면 구분선 없이 내용만 렌더링한다(메타 정의 목록, 버튼 묶음 등).
 */
export function SidebarBlock({
  label,
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  if (!label) return <div>{children}</div>;

  return (
    <div className="border-t border-rule pt-4">
      <div className="mb-2 text-xs font-semibold tracking-overline text-ink-faint">
        {label}
      </div>
      {children}
    </div>
  );
}

/** 상세 본문의 h2 섹션. 사이드바 목차가 이 id로 점프한다. */
export function DetailSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <h2 id={id} className="mb-3 break-after-avoid text-[21px] font-bold tracking-snug">
        {title}
      </h2>
      {children}
    </>
  );
}
