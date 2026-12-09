# V-Lab AI Hub 2.0 — Foundation Build

Nền tảng được tái cấu trúc theo lựa chọn đã chốt:
- React + TypeScript + Vite frontend
- Python FastAPI backend
- Online-first deployment target
- Hỗ trợ cả workspace cá nhân và nhiều học sinh (auth/roles sẽ được bổ sung ở giai đoạn sau)
- Chỉ chọn lọc và chuyển các module cũ có giá trị; không nhúng nguyên file HTML cũ vào app mới

## Đã có trong bản nền tảng
- Dashboard thống kê các phiên mô phỏng đã lưu trên thiết bị, không dùng số liệu hoạt động giả
- Nhật ký phiên mô phỏng có thể xóa từng mục và in/lưu thành báo cáo PDF từ trình duyệt
- Sáu mô phỏng Vật lí: rơi tự do, ném xiên, định luật Hooke, va chạm đàn hồi 1D, con lắc đơn và định luật Ôm; có thông số tương tác, đồ thị, lưu phiên và xuất CSV
- Năm mô phỏng Hóa học: chuẩn độ acid mạnh–base mạnh, pha loãng dung dịch, khí lý tưởng, động học phản ứng bậc nhất và pin điện hóa Zn–Cu; có thông số tương tác, đồ thị, lưu phiên và xuất CSV
- Thư viện 46 hoạt động thực hành/điều tra theo ba môn Vật lí, Hóa học, Sinh học lớp 10–12; có mục tiêu, quy trình, dữ liệu cần ghi, bộ lọc và liên kết tới mô phỏng hoặc Research Studio
- Research Studio nhận CSV, nhập số liệu thủ công, hiển thị scatter plot, tính hồi quy tuyến tính/R² và lưu bảng trong trình duyệt
- Thư viện bài học Vật lí/Hóa học có lọc lớp, môn, tìm kiếm công thức và liên kết tới lab
- Tìm nhanh module bằng ô tìm kiếm hoặc Ctrl/Cmd+K
- Backend FastAPI với health check và danh sách module
- Tổ chức source theo module, component, page và API

**Lưu ý:** Phiên mô phỏng và bảng Research được lưu cục bộ trong trình duyệt hiện tại; chưa có tài khoản hoặc đồng bộ giữa các thiết bị. AI Vision, AI Assistant và Science Academy chưa được triển khai. Không đưa dữ liệu nhạy cảm vào website công khai.

Danh mục thực hành được tuyển chọn theo các mạch nội dung cốt lõi của Chương trình GDPT 2018 áp dụng đến năm 2026. Bộ sách giáo khoa và kế hoạch giáo dục từng trường có thể sắp xếp hoạt động/thí nghiệm khác nhau; thẻ quy trình không thay thế hướng dẫn an toàn và giám sát của giáo viên.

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
