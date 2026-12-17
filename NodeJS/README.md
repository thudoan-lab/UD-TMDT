# Node.js – Express, REST API, Socket.IO, EJS, Supabase

**Sinh viên:** Đoàn Thị Anh Thư – MSSV 88234020329  
**Học phần:** Phát triển ứng dụng TMĐT – 26C3INF50902701

## Nội dung
- `helloworld.js`: server HTTP đầu tiên bằng module `http` (cổng 8080).
- `NodeJS_Express_Supabase_Demo/`: Express và routing, middleware, static files, `dotenv`, REST API CRUD, module CommonJS, chat real-time Socket.IO, EJS, CRUD Company trên Supabase. Chi tiết trong README của thư mục.

## Chạy
```bash
node helloworld.js            # http://localhost:8080

cd NodeJS_Express_Supabase_Demo
cp .env.example .env          # điền SUPABASE_URL và SUPABASE_PUBLISHABLE_KEY
npm install
npm start                     # http://localhost:8080
```

File `.env` chứa key Supabase nên không đưa lên GitHub; dùng `.env.example` làm mẫu.
