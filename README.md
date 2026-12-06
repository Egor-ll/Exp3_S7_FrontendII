# Rumbo — planificación de viajes

Aplicación web para la actividad de Desarrollo Frontend II (PFY2202). Permite explorar destinos y comparar opciones simuladas de vuelos y hoteles para planificar un viaje.

## Tecnologías

- React y Vite
- React Router para la navegación
- Jest y React Testing Library para pruebas unitarias y de integración
- Mock Service Worker (MSW) para simular las integraciones REST y GraphQL
- Cypress para pruebas end-to-end (E2E)
- ESLint para revisar la calidad y consistencia del código

## Requisitos

- Node.js 24 o superior
- npm

## Ejecutar localmente

```bash
npm install
npm run dev
```

MSW está incluido en `public/` e intercepta las solicitudes a `/api/destinos` y `/graphql`. No se necesita un servidor backend independiente.

## Revisiones de calidad

```bash
npm run lint
npm test
npm run test:coverage
npm run test:e2e
```

La cobertura global mínima está configurada en 60% para sentencias, funciones y líneas. La cobertura actual supera el 90% en esos tres indicadores. Cypress ejecuta cuatro recorridos de usuario contra el servidor local y las respuestas simuladas por MSW. Si Cypress no encuentra su ejecutable después de instalar las dependencias, ejecútalo una vez con `npm run cypress:install`.

Para abrir Cypress de forma interactiva, inicia la aplicación con `npm run dev` y ejecuta `npm run cypress:open` en otra terminal.

## Estructura del proyecto

```text
src/
  components/   Componentes reutilizables de la interfaz
  contexts/     Estado compartido de selección del viaje
  data/         Catálogo de destinos
  mocks/        Respuestas simuladas REST y GraphQL
  pages/        Inicio, destinos, detalles y resumen del viaje
  services/     Acceso REST, Apollo Client y consultas GraphQL
  styles/       Estilos globales y adaptables
  test/         Configuración de Jest, RTL y MSW
  utils/        Formato de fechas, precios e imágenes
  App.jsx       Rutas y composición principal
  main.jsx      Inicialización de React, Apollo y MSW
cypress/
  e2e/          Recorridos de usuario end-to-end
```

## Publicar en GitHub Pages

El proyecto está preparado para el repositorio `Egor-ll/Exp3_S7_FrontendII`. Durante la compilación en GitHub Actions, Vite configura la ruta base del repositorio y crea `dist/404.html` para permitir la navegación directa a las rutas de la aplicación.

El workflow de `.github/workflows/deploy.yml` ejecuta ESLint, la cobertura de Jest, las pruebas E2E de Cypress y la compilación antes de publicar el contenido de `dist`. En GitHub, selecciona **Settings > Pages** y establece **GitHub Actions** como origen de compilación y publicación. Al subir cambios a `main`, GitHub Actions ejecutará el workflow y mostrará la URL cuando termine la publicación.
