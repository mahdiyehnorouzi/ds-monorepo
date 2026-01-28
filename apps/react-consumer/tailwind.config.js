/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
      // چون کلاس‌ها داخل پکیج stencil تولید می‌شن:
      "./node_modules/@mahdiyehnorouzi/ds-stencil/**/*.{js,mjs,cjs}",
      "../../node_modules/.pnpm/**/node_modules/@mahdiyehnorouzi/ds-stencil/**/*.{js,mjs,cjs}",
    ],
    theme: {
      extend: {},
    },
    plugins: [],
  };
  