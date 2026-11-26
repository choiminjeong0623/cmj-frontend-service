// 비밀번호 재설정 (비밀번호를 잊었을 때, 로그인 전) — ✅ 직접 개발 (2026-11-26 확인)
// ✅ 흐름: 이메일/문자 중 선택 → 아이디·이메일·TIN·휴대전화번호·생년월일 입력 → 일치하면 인증 → 새 비밀번호
// ✅ API는 시큐리티 서버 (포털 앱은 로그인한 사용자만 들어갈 수 있어서) — gateway에서 로그인 없이 통과
// 📘 계정이 없어도 같은 안내 문구 (계정 열거 방지)
// ⚠️ 예시 코드 — 로그인 전이라 apiClient(토큰 붙임) 대신 axios 직접 사용
import { useState } from 'react';
import axios from 'axios';
import { LoginError, toMessage } from './loginMessages';

type Step = 'info' | 'code' | 'password' | 'done';

export function PasswordResetPage() {
  const [step, setStep] = useState<Step>('info');
  const [channel, setChannel] = useState<'EMAIL' | 'SMS'>('EMAIL');
  const [info, setInfo] = useState({ loginId: '', email: '', tin: '', mobile: '', birthDate: '' });
  const [code, setCode] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');

  const base = '/api/security/password-reset';
  const fail = (err: any) => {
    const body = err?.response?.data as LoginError | undefined;
    setMessage(body ? toMessage(body) : '처리하지 못했습니다.');
  };

  async function request() {
    try {
      const { data } = await axios.post(base + '/request', { ...info, channel });
      setMessage(data.message); // 📘 일치 여부와 관계없이 같은 문구
      setStep('code');
    } catch (e) { fail(e); }
  }

  async function verify() {
    try {
      const { data } = await axios.post(base + '/verify', { loginId: info.loginId, code });
      setResetToken(data.resetToken);
      setMessage('');
      setStep('password');
    } catch (e) { fail(e); }
  }

  async function complete() {
    if (next !== confirm) return setMessage('새 비밀번호와 확인 값이 다릅니다.');
    try {
      await axios.post(base + '/complete', { loginId: info.loginId, resetToken, newPassword: next });
      setStep('done');
    } catch (e) { fail(e); }
  }

  const field = (k: keyof typeof info, label: string) => (
    <input value={info[k]} onChange={(e) => setInfo({ ...info, [k]: e.target.value })} placeholder={label} />
  );

  return (
    <div className="password-reset">
      {step === 'info' && (
        <>
          <div>
            <label><input type="radio" checked={channel === 'EMAIL'} onChange={() => setChannel('EMAIL')} /> 이메일</label>
            <label><input type="radio" checked={channel === 'SMS'} onChange={() => setChannel('SMS')} /> 문자</label>
          </div>
          {field('loginId', '아이디')}
          {field('email', '이메일')}
          {field('tin', 'TIN')}
          {field('mobile', '휴대전화번호')}
          {field('birthDate', '생년월일 (YYYY-MM-DD)')}
          <button onClick={request}>인증번호 받기</button>
        </>
      )}
      {step === 'code' && (
        <>
          <input value={code} onChange={(e) => setCode(e.target.value)} maxLength={6} placeholder="인증번호 6자리" />
          <button onClick={verify}>확인</button>
        </>
      )}
      {step === 'password' && (
        <>
          <input type="password" value={next} onChange={(e) => setNext(e.target.value)} placeholder="새 비밀번호" />
          <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="새 비밀번호 확인" />
          <button onClick={complete}>변경</button>
        </>
      )}
      {step === 'done' && <p>비밀번호를 변경했습니다. 다시 로그인하세요.</p>}
      {message && <p>{message}</p>}
    </div>
  );
}
