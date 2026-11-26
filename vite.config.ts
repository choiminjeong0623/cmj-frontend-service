import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 개발 서버: /api 는 gateway 로 넘김 (⚠️ 예시 주소)
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:8080' } },
});
