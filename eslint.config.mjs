import nextVitals from "eslint-config-next/core-web-vitals";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  ...nextVitals,
  globalIgnores([".next/**", "out/**", "build/**", "node_modules/**", "next-env.d.ts"]),
  {
    rules: {
      // Plain <img> is intentional: keeps the original layout pixel-identical.
      "@next/next/no-img-element": "off",
      "no-unused-vars": ["warn", { varsIgnorePattern: "^[A-Z_]", argsIgnorePattern: "^_" }],
    },
  },
  {
    // Upstream shadcn/ui source — kept byte-for-byte; don't "fix" generated code.
    files: ["src/components/ui/**", "src/hooks/use-mobile.js"],
    rules: {
      "react-hooks/purity": "off",
      "react-hooks/set-state-in-effect": "off",
      "no-unused-vars": "off",
    },
  },
  {
    // @react-pdf/renderer <Image> is not an HTML <img> and has no alt prop.
    files: ["src/features/**/EventSlip.jsx", "src/features/**/HallTicketPDFRenderer.jsx"],
    rules: { "jsx-a11y/alt-text": "off" },
  },
]);
