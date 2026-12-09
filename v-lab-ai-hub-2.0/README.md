# V-Lab AI Hub 2.0 — Foundation Build

Nền tảng được tái cấu trúc theo lựa chọn đã chốt:
- React + TypeScript + Vite frontend
- Python FastAPI backend
- Online-first deployment target
- Hỗ trợ cả workspace cá nhân và nhiều học sinh (auth/roles sẽ được bổ sung ở giai đoạn sau)
- Chỉ chọn lọc và chuyển các module cũ có giá trị; không nhúng nguyên file HTML cũ vào app mới

## Đã có trong bản nền tảng
- Dashboard mới, điều hướng module
- Trang mô phỏng rơi tự do hoạt động với thông số độ cao và g
- Trang mô phỏng chuẩn độ acid–base với đường cong pH
- Các khung module cho Curriculum, Research Studio, AI Vision, AI Assistant và Science Academy
- Backend FastAPI với health check và danh sách module
- Tổ chức source theo module, component, page và API

**Lưu ý:** Số liệu dashboard là dữ liệu minh họa; không được xem là tiến độ thật. Các module AI Vision, AI Assistant, tài khoản, đồng bộ dữ liệu và xuất báo cáo thật chưa được triển khai trong giai đoạn này.

## Yêu cầu
- Node.js 20+
- Python 3.10+

## Chạy frontend
```bash
npm install
npm run dev
```
Mở http://localhost:5173

## Chạy backend
```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\\Scripts\\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
API docs: http://localhost:8000/docs

## Kiểm tra build
```bash
npm run build
```

## Cấu trúc
```text
frontend (root src/)     React application
backend/                 FastAPI service
src/components/          Reusable UI
src/pages/               App pages
src/data/                Navigation and seed metadata
src/types.ts             Shared frontend types
```

## Chuyển đổi từ V-Lab 2026
File HTML cũ là nguồn tham chiếu và cần được giữ nguyên ở ngoài dự án hoặc trong thư mục `legacy/` riêng. Module được chọn để chuyển trước:
1. Free fall
2. Acid-base titration
3. Curriculum content
4. Molecular 3D
5. AI Vision (sau khi thay demo data bằng pipeline video thực)
6. Challenges and media library

Không sao chép nguyên khối JavaScript cũ vào một component lớn. Mỗi module phải có mô hình dữ liệu, giao diện và kiểm thử riêng.

## Triển khai frontend lên GitHub Pages
- Workflow `.github/workflows/deploy-pages.yml` ở thư mục gốc repository sẽ tự build và publish frontend khi có thay đổi trong thư mục này trên nhánh `main`.
- Vite dùng base path `/v-lab-ai-hub/`, đúng với URL project site của GitHub Pages.
- Bật **Settings → Pages → Build and deployment → Source: GitHub Actions** trong repository.
- Backend FastAPI trong thư mục `backend/` không chạy trên GitHub Pages và cần được host riêng.
- Các tính năng cần API/backend, tài khoản, đồng bộ dữ liệu hoặc AI sẽ chưa hoạt động trên website tĩnh cho đến khi backend được host và cấu hình URL API/CORS.
- Không lưu secret ở frontend; chỉ lưu secret trong environment variables của dịch vụ backend.

## Giai đoạn tiếp theo
1. Chốt danh sách thí nghiệm cũ cần giữ.
2. Chuyển curriculum và molecular 3D.
3. Tạo lớp API client và cấu hình môi trường dev/staging/prod.
4. Bổ sung test cho các công thức vật lí/hóa học.
5. Tạo database schema, authentication và phân quyền.
