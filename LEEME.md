# TradeLog — Guía rápida

## Instalar como app de escritorio

1. Entra a **https://app.netlify.com/drop** desde tu computador y arrastra esta carpeta `deploy` completa (o usa GitHub Pages si prefieres publicaciones ilimitadas sin créditos).
2. Te da un enlace propio. Ábrelo en **Chrome** en tu computador.
3. En la barra de direcciones, a la derecha, aparece un ícono de instalar (una pantalla con una flecha) — o desde el menú ⋮ → "Instalar TradeLog".
4. Se abre como una ventana propia, con su ícono en el dock/escritorio — igual que una app de escritorio normal.

## Cómo funciona

- **Sin login, sin nube.** Todo (incluidas las imágenes) se guarda en este computador, en una base de datos local del navegador (IndexedDB) — mucho más espacio que el almacenamiento simple, aguanta cientos de capturas sin problema.
- **Cada operación**: sube la captura, escribe el par (ej. EUR/USD), marca si fue ganada o perdida, y describe la operación con tus propias palabras (condiciones del mercado, estrategia, qué hiciste bien o mal).
- **Divisas**: efectividad (% de operaciones ganadas) por cada par que operas.
- **Semanal**: un mini-resumen automático, semana por semana, de tu efectividad en cada par.
- **Análisis**: 
  - Palabras que más se repiten en tus operaciones ganadoras vs. las perdedoras — así vas viendo qué condiciones describes más seguido cuando te va bien (y cuándo te va mal), basado en tus propias palabras.
  - Un resumen automático cada 100 operaciones: efectividad de ese bloque, mejor y peor par operado en esas 100.
- **Perfil**: exportar copia de seguridad completa (incluye las imágenes en el archivo).

## Nota honesta

La app no "mira" tus capturas con inteligencia artificial — la sugerencia de condiciones sale de las palabras que tú escribes en cada descripción. Entre más detallado seas describiendo (tendencia, sesión, patrón, timeframe, etc.), más útil va a ser el análisis.
