// 비밀번호 변경 (로그인한 사용자) — ✅ 직접 개발 (2026-11-26 확인)
// ✅ 입력 칸 3개: 현재 비밀번호 / 새 비밀번호 / 새 비밀번호 확인
// ✅ 새 비밀번호가 현재 비밀번호와 같으면 저장 안 됨 — 화면에서 먼저 막고, 서버에서도 해시로 다시 확인
// ✅ 현재 비밀번호가 틀리면 서버가 거절 → 변경 불가
// ✅ AD 계정(직원)은 우리 시스템에서 바꿀 수 없음 → 서버가 ad_password_change_not_supported
// ⚠️ 예시 코드 (API 주소·문구는 예시)
import { useState } from 'react';
import { apiClient } from '@cmj/frontend-common';
import { LoginError, toMessage } from '../login/loginMessages';

export function ChangePasswordPage() {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');

  async function save() {
    // 화면 검사 (✅) — 우회할 수 있으므로 서버도 같은 검사를 함
    if (next !== confirm) return setMessage('새 비밀번호와 확인 값이 다릅니다.');
    if (next === current) return setMessage('현재 비밀번호와 같은 비밀번호는 쓸 수 없습니다.');
    try {
      await apiClient.post('/security/password', { currentPassword: current, newPassword: next });
      setMessage('비밀번호를 변경했습니다.');
    } catch (err: any) {
      const body = err?.response?.data as LoginError | undefined;
      setMessage(body ? toMessage(body) : '비밀번호를 변경하지 못했습니다.');
    }
  }

  return (
    <div className="change-password">
      <input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} placeholder="현재 비밀번호" />
      <input type="password" value={next} onChange={(e) => setNext(e.target.value)} placeholder="새 비밀번호" />
      <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="새 비밀번호 확인" />
      <button onClick={save} disabled={!current || !next || !confirm}>저장</button>
      {message && <p>{message}</p>}
    </div>
  );
}
