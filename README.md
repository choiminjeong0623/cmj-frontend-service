# cmj-frontend-service

> ⚠️ **참고용 예시 코드입니다.** 실제 프로젝트 코드가 아니며, 면접 대비를 위해 기억하는 구조와 대화로 확정한 사항을 바탕으로 다시 짠 것입니다. 빌드·실행은 검증하지 않았습니다.
>
> ✅ 실제로도 화면은 공통 화면 코드와 업무 화면 코드가 나뉘어 있었습니다. 이 저장소는 **업무 화면 쪽**입니다.

## 들어 있는 것

| 파일 | 내용 | 근거 |
|---|---|---|
| `pages/login/LoginPage.tsx` | 직원(AD)/외부 사용자 구분, 로그인 → MFA 인증번호 → 포털 메인, 재발송 | ✅ Q18·Q19·Q23 |
| `pages/login/loginMessages.ts` | 실패 이유별 메시지 (아이디·비밀번호 묶음, 남은 횟수, 잠금 시간, 인사 상태) | ✅ Q18 |
| `pages/main/PortalMainPage.tsx` | 공지·바로가기·내 정보 요약 | ✅ Q20 (영역), ⚠️ API는 예시 |
| `pages/mypage/ChangePasswordPage.tsx` | 비밀번호 변경: 현재·새·확인 3칸, 현재와 같으면 화면에서 막음(서버도 확인) | ✅ |
| `pages/login/PasswordResetPage.tsx` | 비밀번호 재설정: 이메일/문자 선택 → 아이디·이메일·TIN·휴대전화·생년월일 → 인증 → 새 비밀번호 | ✅ (같은 응답 문구는 📘) |
| `pages/sample/TaxpayerSearchPage.tsx` | 세션 코드가 하나도 없는 업무 화면 예시 | 📘 Q17 (가상 화면) |

## 실행 (검증 안 됨)
```bash
npm install     # @cmj/frontend-common 을 GitHub 저장소에서 가져옴 (⚠️ 실제 배포 방식은 미확인)
npm run dev
```

## 이름 변경 안내
실제 고객사·국가를 드러내는 이름은 모두 `cmj-choiminjeong` 형태의 예시 이름으로 바꿨습니다.
- 고객사 이름 → `cmj-choiminjeong` (예: `cmj-choiminjeong 직원`, `ad.cmj-choiminjeong.example`, `hr-db.cmj-choiminjeong.internal`)
- 국가 시간대 → 설정값 `cmj.batch.zone` (예시 값 `Asia/Seoul`)
- 국가·정치 관련 설명 → "고객사 요청" 같은 일반 표현

## 관련 저장소
| 저장소 | 역할 |
|---|---|
| cmj-common-security | 공통 보안 라이브러리 (서버) — Redis 세션·요청마다 세션·권한 검사 |
| cmj-gateway | 게이트웨이 — JWT 서명·만료 확인 |
| cmj-auth-server | 토큰 발급 (OAuth2) |
| cmj-security-server | 로그인 규칙 |
| cmj-portal-app | 포털·관리자 API |
| cmj-spring-batch | 인사 동기화 배치 |
| cmj-redis | Redis에 저장할 값(라벨·공통 코드 등) 정의 + 기동 시 DB→Redis 적재 |
| cmj-frontend-common | 공통 화면 코드 |
| cmj-frontend-service | 업무 화면 코드 |
