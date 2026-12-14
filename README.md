# CV Web — React + TypeScript + Vite

Portfolio personal estático preparado para publicar gratuitamente en Cloudflare Pages.

## Requisitos

- Node.js LTS
- npm

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilación

```bash
npm run build
npm run preview
```

El resultado de producción se genera en `dist/`.

## Personalización imprescindible

Edita `src/data/profile.ts`:

- Sustituye el correo de ejemplo.
- Verifica nombre, experiencia, empresa y fechas.
- Completa los centros educativos.
- Sustituye los proyectos de ejemplo por proyectos reales.
- Añade tu URL de GitHub si quieres mostrarla.

Añade tus archivos:

- Fotografía: `public/images/profile.jpg`
- CV PDF: `public/documents/cv.pdf`

No publiques hasta comprobar que todos los datos son correctos.

## Publicación en Cloudflare Pages

1. Sube el proyecto a un repositorio de GitHub.
2. En Cloudflare, entra en Workers & Pages y crea una aplicación Pages conectada a Git.
3. Selecciona el repositorio.
4. Configura:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Publica. Cloudflare asignará un subdominio gratuito `*.pages.dev`.
6. Cada `git push` a la rama configurada desencadenará un nuevo despliegue.

## Notas

- Es una web estática: no necesita servidor Node.js en producción ni base de datos.
- La primera versión es una SPA de una sola página. Los metadatos SEO están incluidos en `index.html`; si se desea maximizar la indexación, el siguiente paso puede ser añadir prerenderizado estático.
- No se ha configurado analítica ni formulario externo para evitar servicios y tratamiento de datos innecesarios.
