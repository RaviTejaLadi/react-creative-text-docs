# react-creative-text-docs

Documentation and playground for [`react-creative-text`](https://www.npmjs.com/package/react-creative-text) **v1.3**.

## Local package

This app consumes the sibling package via a file dependency:

```json
"react-creative-text": "file:../react-creative-text"
```

Build the library first if `dist/` is missing:

```bash
cd ../react-creative-text
npm install
npm run build
```

Then install and run the docs:

```bash
cd ../react-creative-text-docs
npm install
npm run dev
```

Docs run at [http://localhost:1010](http://localhost:1010).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite docs site |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview production build |

## Docs coverage (v1.3)

- Isolated / hashed package styles (no global CSS leak)
- Auto CSS via package entry; optional `react-creative-text/styles.css`
- Prop defaults aligned with the published API
- JSDoc / TypeScript interfaces on the API Reference page
- Playground and examples import `CreativeText` from the package
