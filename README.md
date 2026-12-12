# KRYPTO.

Kalkulator kriptografi klasik berbasis React dan Vite. Aplikasi ini mendukung Vigenere, Affine, Playfair, Hill, dan Enigma, termasuk mode enkripsi/dekripsi dan validasi kunci.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

## Validasi

```bash
npm run lint
npm run test:crypto
npm run build
```

> Catatan: Playfair menggunakan alfabet 5x5 (J digabung dengan I) dan dapat menambahkan filler X/Q saat enkripsi. Hasil dekripsi perlu dibaca dengan memperhatikan filler tersebut.

## Teknologi

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
