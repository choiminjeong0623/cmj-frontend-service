// 포털 메인 (✅ 포털 3개(IPT 내부 직원 / OPT 기관 / EPT 납세자) 메인을 모두 퍼블리싱, Q20)
// 영역: 공지·알림 / 바로가기 / 내 정보 요약. 색은 CSS 변수(테마)라 포털별로 관리자 화면에서 바꿈
// ⚠️ 예시 코드 — API 주소와 응답 모양은 미확인
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { apiClient, RootState } from '@cmj/frontend-common';

interface Notice { id: number; title: string; postedAt: string }

export function PortalMainPage() {
  const menus = useSelector((s: RootState) => s.session.menus);
  const labels = useSelector((s: RootState) => s.session.labels);
  const [notices, setNotices] = useState<Notice[]>([]);

  useEffect(() => {
    // 업무 화면은 apiClient 로 부르기만 함 → 401·403·만료 시각 갱신은 공통 코드가 처리
    apiClient.get<Notice[]>('/portal/notices').then((r) => setNotices(r.data));
  }, []);

  return (
    <div className="portal-main">
      <section className="card">
        <h2>{labels['main.notice'] ?? 'Notice'}</h2>
        <ul>{notices.map((n) => <li key={n.id}>{n.title}</li>)}</ul>
      </section>
      <section className="card">
        <h2>{labels['main.shortcut'] ?? 'Shortcuts'}</h2>
        {/* 바로가기도 "내가 쓸 수 있는 화면"(세션 메뉴) 안에서만 보여 줌 */}
        {menus.slice(0, 6).map((m) => <a key={m.screenId} href={`/screens/${m.screenId}`}>{m.menuNm}</a>)}
      </section>
      <section className="card">
        <h2>{labels['main.myinfo'] ?? 'My info'}</h2>
        {/* 내 정보 요약 — 세션 값(사용자 유형·소속·언어 등)을 서버에서 받아 표시 (⚠️ 항목 미확인) */}
      </section>
    </div>
  );
}
