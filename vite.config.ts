import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const MIME_TYPES: Record<string, string> = {
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'serve-zero-build-gh-pages',
        enforce: 'pre',
        resolveId(id: string) {
          if (id === 'three') {
            return {
              id: 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js',
              external: true,
            };
          }
          if (id.startsWith('three/addons/')) {
            return {
              id: `https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/${id.slice('three/addons/'.length)}`,
              external: true,
            };
          }
          return null;
        },
        configureServer(server) {
          // Skip Vite background pre-transform/warmup for zero-build /js/ modules (browser loads them raw via importmap)
          if (typeof server.warmupRequest === 'function') {
            const origWarmup = server.warmupRequest.bind(server);
            server.warmupRequest = (url: string, options?: Parameters<typeof server.warmupRequest>[1]) => {
              if (url && (url.startsWith('/js/') || url.startsWith('./js/'))) {
                return Promise.resolve();
              }
              return origWarmup(url, options);
            };
          }

          server.middlewares.use((req, res, next) => {
            const rawUrl = (req.url || '').split('?')[0];
            const isStatic =
              rawUrl.startsWith('/js/') ||
              rawUrl.startsWith('/css/') ||
              rawUrl.startsWith('/assets/') ||
              rawUrl === '/site.webmanifest' ||
              rawUrl === '/DEV_LOG.txt';
            if (!isStatic) return next();

            const filePath = path.join(__dirname, rawUrl.replace(/^\/+/, ''));
            if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
              const ext = path.extname(filePath).toLowerCase();
              res.statusCode = 200;
              res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
              res.setHeader('Cache-Control', 'no-cache');
              fs.createReadStream(filePath).pipe(res);
              return;
            }
            next();
          });
        },
      },
      {
        name: 'copy-static-gh-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          for (const dir of ['css', 'js', 'assets']) {
            const src = path.resolve(__dirname, dir);
            const dest = path.resolve(distDir, dir);
            if (fs.existsSync(distDir) && fs.existsSync(src)) {
              fs.cpSync(src, dest, {recursive: true, force: true});
            }
          }
          for (const file of ['site.webmanifest', 'DEV_LOG.txt']) {
            const src = path.resolve(__dirname, file);
            const dest = path.resolve(distDir, file);
            if (fs.existsSync(distDir) && fs.existsSync(src)) {
              fs.copyFileSync(src, dest);
            }
          }
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        external: (id: string) =>
          id === 'three' || id.startsWith('three/'),
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
      exclude: ['three'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
