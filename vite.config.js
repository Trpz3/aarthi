import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css' || assetInfo.name?.endsWith('.css'))
            return 'assets/theme.css';
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
});
