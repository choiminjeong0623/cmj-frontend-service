// 로그인 화면 (✅ 퍼블리싱 + 화면 기능·API 연결을 본인이 맡음, Q18)
// 흐름: 아이디·비밀번호 → (MFA 대상이면) 인증번호 입력 → 같은 로그인 요청에 mfaCode 를 붙여 다시 보냄 → afterLogin → 포털 메인
// - 로그인 요청은 gateway 를 거쳐 auth-server 에 만든 로그인 API(/api/auth/login)로 감 (🟩 2026-11-26)
//   ⚠️ 실제 주소·요청 모양은 예시
// - 실패 이유는 서버가 코드로 내려주고, 화면은 loginMessages 로 이유별 문구를 고름
// ⚠️ 예시 코드 (TIN 로그인·다국어 전환·비밀번호 재설정 연결은 생략)
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { afterLogin } from '@cmj/frontend-common';
import { LoginError, toMessage } from './loginMessages';

export function LoginPage() {
  const [params] = useSearchParams();
  const [loginType, setLoginType] = useState<'ID' | 'AD'>('ID'); // ✅ cmj-choiminjeong 직원 = AD, 외부 사용자 = 일반 계정
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [mfaStep, setMfaStep] = useState(false);
  const [mfaCode, setMfaCode] = useState('');
  const [message, setMessage] = useState(
    params.get('reason') === 'DUPLICATE_LOGIN' ? '다른 곳에서 로그인되어 로그아웃되었습니다.' : '', // ✅ 중복 로그인 안내
  );

  async function requestToken(withMfa: boolean) {
    const body = { loginId: username, password, loginType, mfaCode: withMfa ? mfaCode : undefined };
    try {
      const { data } = await axios.post('/api/auth/login', body); // JSON 본문
      await afterLogin(data.accessToken); // 항상 포털 메인으로
    } catch (err) {
      const body = (axios.isAxiosError(err) ? err.response?.data : null) as LoginError | null;
      if (body?.error === 'mfa_required') {
        // 비밀번호까지 통과 → 서버가 인증번호를 보냈음 → 입력 단계로
        setMfaStep(true);
        setMessage('등록된 연락처로 인증번호를 보냈습니다. 10분 안에 입력하세요.');
        return;
      }
      setMessage(body ? toMessage(body) : '로그인하지 못했습니다.');
    }
  }

  return (
    <div className="login">
      {!mfaStep ? (
        <form onSubmit={(e) => { e.preventDefault(); requestToken(false); }}>
          <div className="login-tabs">
            <button type="button" onClick={() => setLoginType('AD')} aria-pressed={loginType === 'AD'}>직원</button>
            <button type="button" onClick={() => setLoginType('ID')} aria-pressed={loginType === 'ID'}>외부 사용자</button>
          </div>
          <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="아이디" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="비밀번호" />
          <button type="submit">로그인</button>
        </form>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); requestToken(true); }}>
          <input value={mfaCode} onChange={(e) => setMfaCode(e.target.value)} maxLength={6} placeholder="인증번호 6자리" />
          <button type="submit">확인</button>
          {/* 재발송 = mfaCode 없이 다시 요청. 10분 안이면 서버가 mfa_resend_too_soon 으로 막음 (✅ Q19) */}
          <button type="button" onClick={() => requestToken(false)}>인증번호 다시 받기</button>
        </form>
      )}
      {message && <p className="login-message">{message}</p>}
      <a href="/password-reset">비밀번호를 잊으셨나요?</a> {/* ✅ 재설정은 로그인 전 기능 */}
    </div>
  );
}
