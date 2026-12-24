# External images

Record: `src/features/products/data/external-images.json` (one entry per product with no captured picture).

- Add or change: put the image address in `url` and the page it came from in `source`.
- Remove: clear `url` and `file`.
- Keep a local copy: run `node scripts/fetch-images.mjs`. Without this the site loads the picture from the other website, which can break.
- Use only exact product matches that you have permission to use.
