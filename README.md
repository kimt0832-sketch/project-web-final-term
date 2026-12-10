# 🎬 QuickShow – Hệ thống Đặt vé Xem phim Trực tuyến

Đồ án cuối kỳ môn **Lập trình Web (INT1334)** – Học viện Công nghệ Bưu chính Viễn thông (PTIT – Cơ sở tại TP.HCM).

## 📌 Giới thiệu đề tài
**QuickShow** là ứng dụng Web Fullstack đặt vé xem phim trực tuyến cho phép người dùng duyệt phim đang chiếu, xem thông tin chi tiết, chọn ngày và khung giờ chiếu, tương tác chọn ghế ngồi theo thời gian thực (Realtime) và quản lý lịch sử đặt vé. Hệ thống tích hợp phân hệ Quản trị (Admin) để quản lý danh sách phim, tạo suất chiếu và thống kê doanh thu.

## 👥 Thành viên thực hiện & Phân công
| Thành viên | Nhánh GitHub | Vai trò & Nhiệm vụ chính |
| :--- | :--- | :--- |
| **Huỳnh Trần Thu Thảo** | `feature/frontend` | Phát triển Frontend (**Next.js 14+ App Router**, Tailwind CSS, Zod + React Hook Form, Context API, Socket.io Client), Hoàn thiện Báo cáo PDF |
| **Nguyễn Thị Thu Tâm** | `feature/backend` | Phát triển Backend (**Node.js, Express, MongoDB Transaction**, JWT + Refresh Token, Socket.io, Nodemailer), Ghép nối API & Deploy (Vercel + Render) |

## 🛠 Công nghệ & Kiến trúc sử dụng
* **Frontend:** Next.js 14+ (App Router), Tailwind CSS, React Hook Form + Zod, Context API, Socket.io Client
* **Rendering & Next.js Features:** Kết hợp **ISR** (Trang chủ), **SSR** (Trang chi tiết phim), **CSR** (Sơ đồ chọn ghế realtime) và **Next.js Server Actions**
* **Backend:** Node.js, Express.js (MVC Router-Controller), Mongoose ODM, JWT (Access Token & Refresh Token), Socket.io, Nodemailer
* **Database & Deployment:** MongoDB Atlas (Multi-document ACID Transactions chống trùng ghế), Vercel (Frontend), Render (Backend)

## 📁 Cấu trúc thư mục dự án
```text
movies-theatre/
├── client/                 # Mã nguồn Frontend (Next.js App Router)
│   ├── src/
│   │   ├── app/            # Routing, Nested Layouts, SSR/ISR Pages
│   │   ├── actions/        # Next.js Server Actions
│   │   ├── components/     # UI Components tái sử dụng
│   │   ├── context/        # Global State (AuthContext)
│   │   ├── services/       # Tầng giao tiếp REST API
│   │   └── utils/          # Zod schemas, helpers
│   └── .env.example
├── server/                 # Mã nguồn Backend (Node.js + Express)
│   ├── src/
│   │   ├── config/         # Kết nối MongoDB Atlas
│   │   ├── middlewares/    # Xác thực JWT & Phân quyền Admin
│   │   ├── models/         # Mongoose Schemas (User, Movie, Show, Booking)
│   │   ├── routes/         # RESTful API Endpoints
│   │   └── seed.js         # Script nạp dữ liệu mẫu
│   ├── server.js           # Entry point Express & Socket.io
│   └── .env.example
├── .gitignore
└── README.md
