# Agricultural Traceability System FE

Frontend của VTA, hệ thống quản trị nghiệp vụ và truy xuất nguồn gốc nông sản. Bản khởi tạo lấy cấu trúc React, TypeScript, Vite và Ant Design từ `unlocked-cms`, với trang mở đầu và cấu hình riêng cho VTA.

## Chạy local

Yêu cầu Node.js 20.19+ thuộc dòng 20 hoặc Node.js 22.12 trở lên, cùng npm.

```sh
npm ci
npm run dev
```

Vite in địa chỉ local khi khởi động.

```sh
npm run lint
npm run format:check
npm run build
```

## Cấu trúc

- `src/AppShell.tsx` cấu hình provider giao diện, React Query và router.
- `src/router/`, `src/pages/` chứa route và màn hình.
- `src/layouts/` chứa khung trang dùng chung. `src/features/` dành cho các module nghiệp vụ.
- `src/i18n/` chứa trạng thái ngôn ngữ và bản dịch `vi`, `en`. Tiếng Việt là mặc định, lựa chọn ngôn ngữ trên thanh đầu trang được lưu trên trình duyệt.
- `src/lib/api/` chứa cấu hình dùng chung cho truy vấn dữ liệu.
- `src/theme/` chứa theme Ant Design.
- `.agents/rules/` chứa quy tắc phát triển. `AGENTS.md` trỏ đến các quy tắc đó.
