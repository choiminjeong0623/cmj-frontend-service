// 업무 화면 예시 — "업무팀 화면은 세션 코드를 몰라도 된다"를 보여 주기 위한 샘플 (📘 Q17)
// 이 파일에는 토큰·세션·타이머·401 처리 코드가 한 줄도 없다. 전부 공통 화면 코드(cmj-frontend-common)가 한다.
// 권한 없는 사용자가 주소를 직접 쳐도 서버(common-security SessionAuthFilter)가 403 → 공통 코드가 "권한 없음" 안내 (✅ Q7)
// ⚠️ 가상의 화면 — 실제 프로젝트 업무 화면이 아님
import { useState } from 'react';
import { apiClient } from '@cmj/frontend-common';

export function TaxpayerSearchPage() {
  const [tin, setTin] = useState('');
  const [rows, setRows] = useState<{ tin: string; name: string }[]>([]);

  return (
    <div>
      <input value={tin} onChange={(e) => setTin(e.target.value)} placeholder="TIN" />
      <button onClick={async () => setRows((await apiClient.get('/tax/taxpayers', { params: { tin } })).data)}>조회</button>
      <table>
        <tbody>{rows.map((r) => <tr key={r.tin}><td>{r.tin}</td><td>{r.name}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
