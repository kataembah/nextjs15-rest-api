# Next.js REST API + MySQL Auth Example

Project ini adalah contoh backend REST API menggunakan Next.js (API Routes), TypeScript, dan MySQL untuk autentikasi.

---

## Fitur

- API RESTful dengan Next.js 15
- Autentikasi JWT
- Migrasi database MySQL dengan script custom
- TypeScript
- Dokumentasi otomatis dengan Swagger

---

## Struktur Project

| Folder / File             | Deskripsi                                               |
|-------------------------- |--------------------------------------------------------|
| **lib/db.ts**             | Koneksi ke database menggunakan Prisma atau mysql2.     |
| **lib/jwt.ts**            | Utility untuk membuat dan memverifikasi JWT token.      |
| **lib/migrate.ts**        | Menjalankan migrasi database dari script.               |
| **lib/swagger.ts**        | Setup Swagger untuk dokumentasi API otomatis.           |
| **script/migrate.ts**     | Script CLI untuk migrasi schema dari terminal.          |
| **middleware/auth.ts**    | Middleware untuk proteksi route yang membutuhkan login. |
| **auth/login/route.ts**   | API endpoint login user menggunakan credentials.        |
| **auth/register/route.ts**| API endpoint untuk registrasi user baru.                |
| **auth/users/route.ts**   | API endpoint untuk data user (list/detail).             |
| **auth/test/route.ts**    | Endpoint testing untuk validasi token login.            |
| **swagger/route.ts**      | Endpoint utama untuk dokumentasi Swagger.               |

---

## 1. Instalasi Project

### a. Clone Repository

```bash
git clone https://github.com/buildwithranu/nextjs15-rest-api
cd nextjs15-rest-api
```

### b. Install Dependencies

```bash
npm install
```

---

## 2. Konfigurasi Environment Variable

Buat file `.env` di root project dengan isi seperti berikut:

```env
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=next_api
JWT_SECRET=sfefewfrhewhrewryur1121784hash
```

---

## 3. Setup Database MySQL

### a. Menyalakan MySQL dengan XAMPP (Port 3306)

1. **Buka aplikasi XAMPP** di komputer kamu.
2. **Start module MySQL** dengan klik tombol "Start" pada MySQL.
3. Pastikan MySQL berjalan di **port 3306** (default XAMPP).


---

## 4. Koneksi MySQL di Next.js

Contoh file `lib/db.ts` (jika menggunakan mysql2):

```typescript
import mysql from 'mysql2/promise';

export async function getConnection() {
  return await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
  });
}
```

---

## 5. Migrasi Database

Jika kamu punya script migrasi custom, jalankan dengan:

```bash
npm run migrate
```
atau
```bash
node script/migrate.ts
```

---

## 6. Menjalankan Project

```bash
npm run dev
```

Aplikasi akan berjalan di [http://localhost:3000](http://localhost:3000)

---

## 7. Testing API

### Endpoint utama:

- `POST /api/auth/register` : Registrasi user baru
- `POST /api/auth/login` : Login dan mendapatkan JWT token
- `GET /api/auth/users` : Mendapatkan list user (dengan token)
- `GET /api/auth/test` : Testing validasi token login
- `GET /api/swagger` : Dokumentasi API otomatis

Gunakan Postman, Insomnia, atau fetch/axios di frontend untuk mengakses endpoint.

---

## Referensi

- [Next.js Documentation](https://nextjs.org/docs)
- [mysql2 Documentation](https://www.npmjs.com/package/mysql2)
- [Swagger Documentation](https://swagger.io/docs/)
- [MySQL Documentation](https://dev.mysql.com/doc/)

---

MIT License
