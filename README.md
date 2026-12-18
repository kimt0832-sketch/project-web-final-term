# QuickShow – Hệ thống Đặt vé Xem phim Trực tuyến

Đồ án cuối kỳ môn **Lập trình Web (INT1334)** – Học viện Công nghệ Bưu chính Viễn thông (PTIT – Cơ sở tại TP.HCM).

## Giới thiệu đề tài
**QuickShow** là ứng dụng Web Fullstack đặt vé xem phim trực tuyến cho phép người dùng duyệt phim đang chiếu, xem thông tin chi tiết, chọn ngày và khung giờ chiếu, tương tác chọn ghế ngồi theo thời gian thực (Realtime), nhận email xác nhận kèm vé điện tử PDF và quản lý lịch sử đặt vé. Hệ thống tích hợp phân hệ Quản trị (Admin) để quản lý danh sách phim, tạo suất chiếu và thống kê doanh thu.

## Thành viên thực hiện & Phân công
| Thành viên | Nhánh GitHub | Vai trò & Nhiệm vụ chính |
| :--- | :--- | :--- |
| **Huỳnh Trần Thu Thảo** | `feature/frontend` | Phát triển Frontend (**Next.js 14+ App Router**, Tailwind CSS, Zod + React Hook Form, Context API, Socket.io Client), Hoàn thiện Báo cáo PDF |
| **Nguyễn Thị Thu Tâm** | `feature/backend` | Phát triển Backend (**Node.js, Express, MongoDB Transaction**, JWT + Refresh Token, Socket.io, Nodemailer, PDFKit), Kiểm thử tự động (Vitest + Supertest), Ghép nối API & Deploy (Vercel + Render) |

## Công nghệ & Kiến trúc sử dụng
* **Frontend:** Next.js 14+ (App Router), Tailwind CSS, React Hook Form + Zod, Context API, Socket.io Client
* **Rendering & Next.js Features:** Kết hợp **ISR** (Trang chủ), **SSR** (Trang chi tiết phim), **CSR** (Sơ đồ chọn ghế realtime) và **Next.js Server Actions**
* **Backend:** Node.js, Express.js (MVC Router-Controller), Mongoose ODM, JWT (Access Token & Refresh Token), Socket.io, Nodemailer, PDFKit (Xuất vé điện tử PDF)
* **Testing:** Vitest + Supertest (6 test cases kiểm thử API tự động)
* **Database & Deployment:** MongoDB Atlas (Multi-document ACID Transactions chống trùng ghế), Vercel (Frontend), Render (Backend)

## Cấu trúc thư mục dự án
```text
movies-theater/
├── client/                 # Mã nguồn Frontend (Next.js App Router)
│   ├── src/
│   │   ├── app/            # Routing, Nested Layouts, SSR/ISR Pages
│   │   ├── actions/        # Next.js Server Actions
│   │   ├── components/     # UI Components tái sử dụng
│   │   ├── context/        # Global State (AuthContext)
│   │   ├── services/       # Tầng giao tiếp REST API (Axios)
│   │   └── utils/          # Zod schemas, helpers
│   └── .env.example
├── server/                 # Mã nguồn Backend (Node.js + Express)
│   ├── src/
│   │   ├── config/         # Kết nối MongoDB Atlas & Nodemailer/PDFKit
│   │   ├── middlewares/    # Xác thực JWT & Phân quyền Admin
│   │   ├── models/         # Mongoose Schemas (User, Movie, Show, Booking)
│   │   ├── routes/         # RESTful API Endpoints
│   │   ├── app.js          # Cấu hình Express app & Socket.io
│   │   └── seed.js         # Script nạp dữ liệu mẫu
│   ├── tests/
│   │   └── api.test.js     # Bộ kiểm thử API (Vitest + Supertest)
│   ├── server.js           # Entry point khởi chạy server
│   └── .env.example
├── .gitignore
└── README.md
```

---

## Hướng dẫn tải và chạy dự án (Local)

### Yêu cầu môi trường
* **Node.js** (phiên bản `18.x` trở lên)
* **Git**
* Tài khoản **MongoDB Atlas** (hoặc MongoDB cài trên máy)
* Tài khoản **Gmail** có bật Xác minh 2 bước và tạo **App Password** (16 ký tự) dùng cho tính năng gửi email xác nhận kèm vé điện tử PDF

### Bước 1: Clone dự án về máy
Mở terminal (CMD / PowerShell / Git Bash) và chạy:
```bash
git clone https://github.com/kimt0832-sketch/project-web-final-term.git
cd project-web-final-term
```

### Bước 2: Cài đặt & chạy Backend (`server`)
```bash
cd server
npm install
```

Tạo file `.env` từ file mẫu `.env.example`:
```bash
# Windows (CMD)
copy .env.example .env

# macOS / Linux / Git Bash
cp .env.example .env
```

Mở file `server/.env` và điền các biến môi trường thực tế:
```env
PORT=5000
MONGO_URI=<your_mongodb_atlas_connection_string>
JWT_SECRET=<your_jwt_secret>
JWT_REFRESH_SECRET=<your_jwt_refresh_secret>
CLIENT_URL=http://localhost:3000
EMAIL_USER=<your_gmail_address>
EMAIL_PASS=<your_16_char_gmail_app_password>
```

Nạp dữ liệu mẫu vào MongoDB (chạy lần đầu):
```bash
npm run seed
```

Khởi chạy Backend:
```bash
npm run dev
```
Backend sẽ chạy tại: `http://localhost:5000` (kiểm tra nhanh tại `http://localhost:5000/api/health`).

### Bước 3: Cài đặt & chạy Frontend (`client`)
Mở một cửa sổ terminal **mới**, di chuyển vào thư mục `client`:
```bash
cd client
npm install
```

Tạo file `.env.local` từ file mẫu `.env.example`:
```bash
# Windows (CMD)
copy .env.example .env.local

# macOS / Linux / Git Bash
cp .env.example .env.local
```

Kiểm tra nội dung file `client/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

Khởi chạy Frontend:
```bash
npm run dev
```
Mở trình duyệt và truy cập: `http://localhost:3000`.

---

## Tài khoản mẫu (sau khi chạy `npm run seed`)
* **Admin:** `admin@quickshow.com` / `123456`
* **User:** `user@quickshow.com` / `123456`

*(Bạn cũng có thể tự đăng ký bằng Gmail cá nhân để trải nghiệm tính năng gửi email xác nhận kèm vé điện tử PDF).*

## Chạy kiểm thử tự động (Testing)
Mở terminal tại thư mục `server` và chạy:
```bash
npm test
```
Hệ thống sẽ thực thi **6 test cases** bằng **Vitest + Supertest** (Health check, Auth, Phân quyền Admin, Validate mã ghế, Đặt vé thành công, và Chống đặt trùng ghế).
