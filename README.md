# Mapa de la Policía MDP

## Desarrollo

- Requiere Node.js 22.
- Instalar dependencias con `npm ci`.
- Iniciar Vite con `npm run dev`.
- Validar con `npm run lint` y `npm run build`.

El proyecto conserva `package-lock.json` como lockfile único. Por ahora el build
usa la ruta de GitHub Pages `/MP-Mardel/`. Al configurar el dominio propio,
cambiar `base` en `vite.config.js` a `/` y volver a incluir `public/CNAME`.

## Publicación y dominio

El workflow de publicación se ejecuta desde `main` con GitHub Actions. En la
configuración actual del repositorio, Pages todavía publica desde la rama
`gh-pages`; antes de activar este workflow, cambiar la fuente de Pages a
GitHub Actions. `CNAME` y los metadatos están preparados para
`mapadelapoliciamdp.com`. Configurar el dominio en Pages y el DNS, y completar
la verificación HTTPS de GitHub antes de hacer el cambio en producción.
