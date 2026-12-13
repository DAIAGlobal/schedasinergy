import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

/** Lint de presentación Next.js; los adaptadores de persistencia quedan fuera de reglas UI. */
export default defineConfig([
  ...nextVitals,
  {
    rules: {
      // Las rutas reales se adaptan desde src/app hacia src/presentation/app.
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  globalIgnores([".next/**", "node_modules/**", "dist/**"]),
]);
