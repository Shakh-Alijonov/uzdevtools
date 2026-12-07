# UzDevTools

Free browser-based utilities for images, PDFs, developers, text, generators and calculators.

**Website:** https://shakh-alijonov.github.io/uzdevtools/

## Project structure

- `index.html` — application shell
- `css/style.css` — shared styles
- `js/app.js` — application logic, translations and existing tools
- `tools/` — independent tool modules (OCR is in `tools/image/ocr.js`)
- `assets/` — images and icons

## OCR

Image to Text uses Tesseract.js in the browser. The OCR engine and language data are downloaded from a CDN when the tool is first used. Recognition quality depends on image clarity and language model availability.

## Deploy

Upload the complete folder contents to the root of the GitHub Pages repository, preserving folder names. Do not upload only `index.html`.

## Privacy

Most utilities process data locally in the browser. External libraries may be downloaded from CDNs. The OCR tool processes the selected image in the browser; it does not upload the image to an UzDevTools server.
