import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  // Testy liczą po 1000 zadań każdego typu, równolegle. Domyślne 5 s bywa za mało.
  test: { environment: 'node', testTimeout: 30_000 },
});
