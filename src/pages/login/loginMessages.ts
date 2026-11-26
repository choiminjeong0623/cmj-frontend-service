// ✅ 실패 이유별로 화면 메시지를 다르게 구성 (Q18)
//   ⓐ 아이디·비밀번호 오류는 하나로 묶음(무엇이 틀렸는지 알려 주지 않음)
//   ⓑ 남은 시도 횟수  ⓒ 계정 잠금·해제까지 남은 시간  ⓓ 휴직·정직 등 인사 상태(비밀번호가 맞은 뒤에만 옴)
// 서버(auth-server LoginErrorResponseHandler)가 {"error": 코드, "params": {...}} 로 내려준다.
// ⚠️ 문구는 예시. 실제로는 다국어 라벨(Redis)에서 꺼냈음 (Q20)

export interface LoginError {
  error: string;
  params?: { remainingAttempts?: number; unlockAtMillis?: number; hrStatus?: string };
}

export function toMessage(e: LoginError): string {
  switch (e.error) {
    case 'invalid_credentials': {
      const left = e.params?.remainingAttempts;
      return left != null
        ? `아이디 또는 비밀번호가 올바르지 않습니다. (남은 시도 ${left}회)`
        : '아이디 또는 비밀번호가 올바르지 않습니다.';
    }
    case 'account_locked': {
      const at = e.params?.unlockAtMillis;
      const min = at ? Math.max(1, Math.ceil((at - Date.now()) / 60_000)) : null;
      return min ? `계정이 잠겼습니다. 약 ${min}분 뒤에 다시 시도하세요.` : '계정이 잠겼습니다.';
    }
    case 'hr_status_blocked':
      return e.params?.hrStatus === 'RETIRED'
        ? '퇴직 처리된 계정은 로그인할 수 없습니다.'
        : '현재 인사 상태(휴직·정직 등)로 로그인할 수 없습니다.';
    case 'account_disabled':
      return '사용할 수 없는 계정입니다. 관리자에게 문의하세요.';
    case 'ad_unavailable':
      return '인증 서버에 연결할 수 없습니다. 잠시 후 다시 시도하세요.';
    case 'mfa_invalid':
      return '인증번호가 올바르지 않습니다.';
    case 'mfa_expired':
      return '인증번호 유효 시간(10분)이 지났습니다. 다시 받으세요.';
    case 'mfa_resend_too_soon':
      return '인증번호는 10분 안에 다시 받을 수 없습니다. 받은 번호를 입력하세요.';
    case 'invalid_request':
      return '아이디와 비밀번호를 입력하세요.'; // 400 — 필수 값 누락 (Q25)
    default:
      return '로그인하지 못했습니다.';
  }
}
