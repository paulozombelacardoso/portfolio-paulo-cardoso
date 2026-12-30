import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import viteTsconfigPaths from "vite-tsconfig-paths";

const apiTarget = process.env.VITE_API_TARGET || "http://localhost:4000";

/** Gera dist/404.html: o Vercel serve-o, com estado 404, em qualquer endereço inexistente. */
function notFoundPage(): Plugin {
  let outDir = "";
  return {
    name: "not-found-page",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const index = path.join(outDir, "index.html");
      if (!fs.existsSync(index)) return;
      const html = fs
        .readFileSync(index, "utf8")
        .replace(/<title>.*?<\/title>/, '<title>Página não encontrada | Paulo Cardoso</title>\n<meta name="robots" content="noindex" />');
      fs.writeFileSync(path.join(outDir, "404.html"), html);
    }
  };
}

export default defineConfig({
  plugins: [react(), viteTsconfigPaths(), notFoundPage()],
  server: {
    port: 5174,
    proxy: {
      "/api": { target: apiTarget, changeOrigin: false },
      "/uploads": { target: apiTarget, changeOrigin: false }
    }
  },
  test: {
    globals: true,
    environment: "node",
    include: ["server/**/*.test.ts"],
    globalSetup: ["server/test/global-setup.ts"],
    setupFiles: ["server/test/setup.ts"],
    // Os ficheiros partilham a mesma base de dados de teste.
    fileParallelism: false,
    testTimeout: 20000,
    hookTimeout: 30000,
    coverage: {
      provider: "v8"
    }
  }
});
