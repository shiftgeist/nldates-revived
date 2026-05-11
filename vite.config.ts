import { createLogger, defineConfig } from "vite";

const logger = createLogger();
const originalWarn = logger.warn.bind(logger);
logger.warn = (msg, options) => {
  if (msg.includes("build.outDir must not be")) return;
  originalWarn(msg, options);
};

export default defineConfig({
  build: {
    emptyOutDir: false,
    lib: {
      entry: "src/main.ts",
      fileName: () => "main.js",
      formats: ["cjs"],
    },
    minify: false,
    outDir: ".",
    rollupOptions: {
      external: ["obsidian", "electron"],
      output: { exports: "default" },
    },
    sourcemap: "inline",
    target: "ES2018",
  },
  customLogger: logger,
});
