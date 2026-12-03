# Markov · Cartera de créditos
Aplicación web (HTML, CSS y JavaScript puros, sin dependencias ni internet).
## Ejecutar
1. Abre la carpeta en VS Code. 2. Instala la extensión **Live Server**. 3. Clic derecho en `index.html` → *Open with Live Server*.
## Archivos
- `js/core.js`: matemática (P^h, N, B, t, estimación, validaciones). `js/app.js`: interfaz, gráficos SVG, almacenamiento.
- `data/observaciones.csv`: historial ficticio (60 créditos, hasta 8 meses consecutivos) generado simulando la matriz base.
## Persistencia
`localStorage` + exportar/importar CSV (formato exacto del documento). Tolerancia numérica: 1e-9.
## Datos
Todos ficticios. Las cantidades esperadas son valores matemáticos, no observados.
