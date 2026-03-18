# Tour Management

Ứng dụng quản lý tour: Backend (.NET) + Frontend (Next.js).

## Backend (ASP.NET Core)

- Clean Architecture: Domain, Application, Infrastructure, API
- `GET /api/tours` trả về danh sách tour (Id, Name, Price, City)
- Bảo mật: IP whitelist + JWT
- Repository in-memory (có thể thay bằng MySQL sau)

### Chạy Backend

```bash
cd backend
dotnet restore
dotnet run --project src/TourManagement.API
```

API: http://localhost:5000  
Swagger: http://localhost:5000/swagger

### Đăng nhập lấy JWT

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"any"}'
```

Trả về `{"token":"...","username":"admin"}`. Gọi `/api/tours` với header `Authorization: Bearer <token>`.

### Cấu hình

- `appsettings.json`: `AllowedIPs` (whitelist), `Jwt` (Secret, Issuer, Audience), `Cors:AllowedOrigins`

## Frontend (Next.js)

- Next.js 14 (App Router), Tailwind, Redux Toolkit, TanStack Query
- Trang `/tours`: danh sách tour (Name, Price, City), loading, xử lý lỗi
- Trang `/login`: đăng nhập, lưu token vào Redux + localStorage

### Cấu trúc page Next.js (App Router)

- Layout: `app/layout.tsx` — Root layout (Server Component): bọc toàn bộ app bằng `<Providers>`, load CSS global, metadata.
- Routes:
  - `app/page.tsx` — Trang gốc `/`: redirect sang `/tours`.
  - `app/tours/page.tsx` — Trang danh sách tour `/tours` (Client Component): kiểm tra token → nếu chưa có thì hiển thị "Cần đăng nhập" + link `/login`, nếu có thì render header + `<TourList />`.
  - `app/login/page.tsx` — Trang đăng nhập `/login` (Client Component): form username/password, gọi API login, lưu token rồi redirect `/tours`.
- Thư mục:
  - `app/` — Các route (page.tsx) và layout.
  - `components/` — UI dùng chung (Spinner, ErrorMessage, LogoutLink).
  - `features/tours/` — Logic + UI theo feature: `useToursQuery`, `TourList`, `TourListLoading`, `TourListError`, `TourListContent`, `TourCard`.
  - `lib/api/` — API client (fetch, base URL từ env).
  - `store/` — Redux store và slices.
  - `providers/` — Redux Provider + QueryClientProvider + rehydrate auth.

### Cách fetch dữ liệu

- API client (`lib/api/client.ts`): Hàm `fetchTours(token)` gọi `GET /api/tours`, gửi header `Authorization: Bearer <token>`. Base URL lấy từ `NEXT_PUBLIC_API_URL` (mặc định `http://localhost:5000`). Trả về mảng `TourDto[]` (id, name, price, city).
- TanStack Query: Hook `useToursQuery()` (trong `features/tours/useToursQuery.ts`) dùng `useQuery` với:
  - `queryKey`: `['tours', token]` — cache theo token.
  - `queryFn`: gọi `fetchTours(token)`.
  - `enabled: !!token` — chỉ fetch khi đã có token.
- **Trên UI**: Component `TourList` gọi `useToursQuery()`; dựa vào `isLoading`/`isFetching`, `isError`, `data` để lần lượt hiển thị loading, lỗi (với nút retry `refetch()`), hoặc danh sách tour.

### Cách quản lý state

- Redux (state toàn app — auth):
  - Slice `auth` (`store/authSlice.ts`): `token`, `username`. Actions: `setCredentials` (sau login), `logout`, `rehydrateFromStorage` (đọc lại từ localStorage khi load trang).
  - Token/username đồng bộ với `localStorage` (key `tour_auth_token`, `tour_username`) để giữ đăng nhập khi refresh.
  - Trong `app/layout`, `<Providers>` chứa Redux Provider; component con `AuthRehydrate` gọi `rehydrateFromStorage()` một lần khi mount để khôi phục auth từ localStorage.
- TanStack Query (server state — danh sách tour):
  - Dữ liệu tour không lưu trong Redux; dùng TanStack Query để fetch, cache, refetch. Cache key `['tours', token]`, `staleTime` ms (cấu trong Providers).
- Luồng: User đăng nhập → dispatch `setCredentials` → token lưu Redux + localStorage. Vào `/tours` → `useToursQuery()` đọc token từ Redux, gọi API với token → hiển thị loading/error/danh sách.

### Chạy Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Mở http://localhost:3000 → chuyển đến `/tours`. Nếu chưa đăng nhập sẽ thấy "Cần đăng nhập", bấm Đăng nhập và dùng bất kỳ username/password (backend demo chấp nhận mọi username).

## Lưu ý

- IP whitelist mặc định: `127.0.0.1`, `::1`, `localhost`. Nếu gọi API từ máy khác cần thêm IP vào `AllowedIPs`.
- Backend chạy port 5000; frontend cần `NEXT_PUBLIC_API_URL=http://localhost:5000` (hoặc URL backend thực tế).
