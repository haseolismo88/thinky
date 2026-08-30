# Upload Thinky2 ke GitHub / Vercel

Upload **isi folder ini** ke root GitHub repository. Jangan upload fail ZIP ini ke dalam repository.

Sebelum deploy, halaman utama GitHub mesti jelas menunjukkan:

```text
app/
package.json
package-lock.json
next.config.ts
tsconfig.json
```

Di Vercel, pilih framework `Next.js` dan biarkan `Root Directory` kosong (`./`). Vercel akan menjalankan `npm run build` secara automatik.
