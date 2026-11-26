// 화면 진입점 — 공통 스토어를 붙이고 라우팅
// ⚠️ 예시 코드
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout, store } from '@cmj/frontend-common';
import { LoginPage } from './pages/login/LoginPage';
import { PortalMainPage } from './pages/main/PortalMainPage';
import { TaxpayerSearchPage } from './pages/sample/TaxpayerSearchPage';
import { PasswordResetPage } from './pages/login/PasswordResetPage';
import { ChangePasswordPage } from './pages/mypage/ChangePasswordPage';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/password-reset" element={<PasswordResetPage />} /> {/* 로그인 전 */}
        {/* 로그인 뒤 화면은 모두 공통 레이아웃 "안에" 그려짐 → 만료 감시·메뉴는 공통 코드가 처리 */}
        <Route element={<MainLayout />}>
          <Route path="/main" element={<PortalMainPage />} />
          <Route path="/mypage/password" element={<ChangePasswordPage />} /> {/* 로그인 후 */}
          <Route path="/screens/TAX0101" element={<TaxpayerSearchPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/main" />} />
      </Routes>
    </BrowserRouter>
  </Provider>,
);
