import { execFileSync } from 'node:child_process';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import pkg from './package.json' with { type: 'json' };

/** Regenerates src/content/generated/*.json on start-up and whenever content is edited. */
function contentIndex(): Plugin {
  const generate = () => {
    execFileSync('bun', ['scripts/build-index.ts'], { stdio: 'inherit' });
  };
  return {
    name: 'scene-content-index',
    buildStart: generate,
    handleHotUpdate({ file }) {
      if (/\/src\/content\/(en\/)?(techniques|schools|people|timeline|glossary)\//.test(file)) generate();
    },
  };
}

export default defineConfig(({ mode, command, isPreview }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const devPort = Number(env.VITE_DEV_PORT);
  const previewPort = Number(env.VITE_PREVIEW_PORT);
  // Ports are needed only when serving: `vite build` (e.g. on CI) has no .env.
  if (command === 'serve' && !(isPreview ? previewPort : devPort)) {
    throw new Error('VITE_DEV_PORT / VITE_PREVIEW_PORT is not set: copy .env.example to .env');
  }
  return {
    plugins: [contentIndex(), react()],
    define: { __APP_VERSION__: JSON.stringify(pkg.version) },
    server: { port: devPort, strictPort: true, host: '127.0.0.1' },
    preview: { port: previewPort, strictPort: true, host: '127.0.0.1' },
    build: {
      target: 'es2022',
      chunkSizeWarningLimit: 700,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/three')) return 'three';
            // the index of each language (generated/index.<l>.json) and the full articles: let Vite split them into their own chunks
            if (/\/src\/content\/(index|taxonomy)\.ts/.test(id)) return 'content-index';
            return undefined;
          },
        },
      },
    },
  };
});
