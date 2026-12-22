# CienciaPaso
Aplicación web de estudio en español para matemáticas, física y química. Admite texto, PDF, DOCX, TXT y fotografías; importa texto mediante PDF.js, Mammoth y Tesseract. El motor integrado funciona en el navegador (sin API) para los tipos de ejercicios indicados en la guía; para ejercicios más amplios se puede utilizar un modelo local de Ollama.

## Ejecutar localmente
Requisitos: Node.js y npm. En la carpeta del proyecto:
```sh
npm ci
npm run build
npx http-server dist -p 8080
```
Abrir http://localhost:8080. Para Ollama, el panel permite copiar la configuración específica del origen del sitio. Debe estar instalado y en ejecución el modelo elegido. No se envían archivos a servicios externos por defecto.

## Publicar en GitHub Pages
La aplicación es estática. Construir con `npm ci && npm run build` y publicar la carpeta `dist`. En GitHub, abre Settings → Pages y selecciona GitHub Actions como origen. Después ejecuta el flujo «Publicar CienciaPaso en GitHub Pages» desde Actions. El flujo instala las dependencias, construye dist y publica el artefacto. El sitio privado de ChatGPT Sites se publica por separado. No se necesitan claves API.

## Radicales y OCR
El motor integrado simplifica raíces numéricas exactas de índice 2 a 12, reduce radicales semejantes y permite operaciones con términos radicales. Ejemplos: `√72`, `∛720`, `root(720,3)`, `2√25`, `√18 + √8`. No interpreta una barra `/72` como raíz automáticamente. Al cargar fotografías o PDF, puedes seleccionar una zona para volver a reconocer una sola fila o columna, y revisar las expresiones detectadas antes de resolver.

## Límites
Los cálculos integrados no son un tutor universal. Se admiten formatos específicos y problemas sencillos; consulta la guía. OCR puede confundir símbolos, exponentes o tablas; revisa el texto importado. PDF: 25 páginas de texto y hasta 5 páginas escaneadas, 20 MB. Los objetos de ecuación en Word pueden requerir corrección manual. La IA depende de la disponibilidad, capacidades y rendimiento del modelo local; puede cometer errores. No se almacena la foto original en el historial.
