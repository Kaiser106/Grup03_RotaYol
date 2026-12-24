# RotaYol — Şehirlerarası Ulaşım & Rota Planlama Platformu

**Ders:** Web Programlama (2026–2027 Güz Dönemi)  
**Grup:** Grup 3  
**Üyeler:** Cihan Arslan, Muhammet Öztürk, Emrullah Satıcı, Mert Ensar Adıcan  
**Teslim Dosya Adı Önerisi:** `Grup03_RotaYol.mp4` (maks. 10 dk)

---

## 1. Kullanılan Teknoloji Yığını
| Katman | Teknoloji |
| --- | --- |
| Arayüz & Tasarım | HTML5 (semantik), CSS3, Bootstrap 5, Bootstrap Icons |
| Modern Frontend | React 18 (Vite), React Router v6, Axios |
| Backend & API | ASP.NET Core 8 Web API, Katmanlı Mimari, DTO Doğrulama |
| Veritabanı & ORM | Entity Framework Core + SQLite (otomatik seed verisi ile) |
| Güvenlik | JWT Bearer Authentication, `PasswordHasher`, Rol Bazlı Yetkilendirme (`Admin` / `User`) |
| Performans & Loglama | `IMemoryCache` (CRUD sonrası otomatik invalidation), merkezi `ExceptionHandlingMiddleware`, `RequestLoggingMiddleware` |
| Paketleme | Docker, Docker Compose, Nginx reverse proxy |

---

## 2. Docker ile Tek Komutla Çalıştırma
```bash
docker compose up --build
```
Uygulama ayağa kalktıktan sonra:
* **Web Arayüzü:** http://localhost:3000
* **API Sağlık Kontrolü:** http://localhost:8080/api/health
* **Swagger API Dokümantasyonu:** http://localhost:8080/swagger

Durdurmak için:
```bash
docker compose down
```

### Demo Hesapları
| Rol | E-posta | Parola |
| --- | --- | --- |
| Yönetici (`Admin`) | `admin@rotayol.tr` | `Admin123!` |
| Yolcu (`User`) | `yolcu@rotayol.tr` | `Yolcu123!` |

---

## 3. Yerel (Docker Olmadan) Çalıştırma
**Backend:**
```bash
cd backend
dotnet restore
dotnet run
```
**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

---

## 4. Öne Çıkan Özellikler ve API Uçları
* **Sefer Arama & Filtreleme:** `GET /api/trips?origin=&destination=&vehicleType=&maxPrice=&sortBy=`
* **Sefer Detayı & Duraklar:** `GET /api/trips/{id}`, `GET /api/stops?tripId=`
* **Yönetim CRUD (`Admin` JWT gerekli):**
  * `POST / PUT / DELETE /api/trips`
  * `POST / PUT / DELETE /api/stops`
  * `POST / PUT / DELETE /api/announcements`
* **Duyuru Panosu:** `GET /api/announcements?category=`
* **Kimlik Doğrulama:** `POST /api/auth/register`, `POST /api/auth/login`
* **Bilet Maliyeti & Süre Hesaplayıcı:** `POST /api/calculator/cost`

---

## 5. 10 Dakikalık Video Sunum Dağılım Önerisi
| Süre | Üye | Anlatılacak Bölüm |
| --- | --- | --- |
| 00:00 – 02:30 | Cihan Arslan | Proje tanıtımı, Docker ile kurulum ve çalıştırma, genel mimari |
| 02:30 – 05:00 | Muhammet Öztürk | Frontend (React + Bootstrap), responsive görünüm, sefer arama/filtreleme ve durak çizelgesi |
| 05:00 – 07:30 | Emrullah Satıcı | ASP.NET Core Web API, CRUD işlemleri (Yönetim Paneli), bilet hesaplayıcı ve Swagger |
| 07:30 – 10:00 | Mert Ensar Adıcan | JWT kimlik doğrulama, rol bazlı güvenlik, middleware/loglama ve `IMemoryCache` gösterimi |
