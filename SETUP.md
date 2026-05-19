# EasyE AI - Hướng Dẫn Cài Đặt

## 1. Lấy API Keys (Miễn phí)

### Google Gemini API Key
1. Truy cập [Google AI Studio](https://aistudio.google.com/)
2. Đăng nhập bằng tài khoản Google
3. Click **"Get API Key"** → **"Create API Key"**
4. Chọn project hoặc tạo mới → Copy API key
5. **Miễn phí**: 15 requests/phút, 1 triệu tokens/ngày

### Groq API Key
1. Truy cập [Groq Console](https://console.groq.com/)
2. Đăng ký tài khoản (không cần thẻ tín dụng)
3. Vào **API Keys** → **Create API Key**
4. Copy API key
5. **Miễn phí**: 30 requests/phút, 14,400 requests/ngày

### Google OAuth (cho đăng nhập bằng Google)
1. Truy cập [Google Cloud Console](https://console.cloud.google.com/)
2. Tạo project mới hoặc chọn project có sẵn
3. Vào **APIs & Services** → **Credentials**
4. Click **"Create Credentials"** → **"OAuth 2.0 Client ID"**
5. Application type: **Web application**
6. Authorized redirect URIs: `http://localhost:3000`
7. Copy **Client ID** và **Client Secret**

### MongoDB Atlas (Database miễn phí)
1. Truy cập [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Đăng ký tài khoản miễn phí
3. Tạo cluster mới (chọn **M0 Free Tier**)
4. Tạo database user (username + password)
5. Whitelist IP: `0.0.0.0/0` (cho development)
6. Click **Connect** → **Connect your application**
7. Copy connection string, thay `<password>` bằng password vừa tạo

---

## 2. Cài Đặt Backend (FastAPI)

```bash
# Di chuyển vào thư mục backend
cd easye-ai/backend

# Tạo virtual environment
python -m venv venv

# Kích hoạt virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Cài đặt dependencies
pip install -r requirements.txt

# Tạo file .env từ template
copy .env.example .env
```

### Cấu hình file `.env`:
```env
# MongoDB - paste connection string từ Atlas
MONGODB_URL=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/easye_ai?retryWrites=true&w=majority

# JWT - đổi thành chuỗi ngẫu nhiên bất kỳ
JWT_SECRET=my-super-secret-key-abc123xyz

# Google OAuth
GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxx

# AI API Keys
GEMINI_API_KEY=AIzaSy...your-gemini-key
GROQ_API_KEY=gsk_...your-groq-key

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### Chạy backend:
```bash
uvicorn app.main:app --reload --port 8000
```

Backend sẽ chạy tại: http://localhost:8000
API docs: http://localhost:8000/docs

---

## 3. Cài Đặt Frontend (Next.js)

```bash
# Di chuyển vào thư mục gốc
cd easye-ai

# Tạo file .env.local
copy .env.local.example .env.local
```

### Cấu hình file `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com
```

### Chạy frontend:
```bash
npm run dev
```

Frontend sẽ chạy tại: http://localhost:3000

---

## 4. Sử Dụng

1. Mở http://localhost:3000
2. Click **"Bắt đầu học"** hoặc vào `/login`
3. Đăng ký tài khoản mới (email + password)
4. Sau khi đăng nhập, bạn sẽ vào Dashboard
5. Chọn dịch vụ muốn sử dụng:
   - **Luyện Hội Thoại**: Chat với AI tutor
   - **Hỗ Trợ Viết**: Paste bài viết để AI kiểm tra
   - **Kiểm Tra Ngữ Pháp**: Nhập câu cần check
   - **Từ Vựng**: Chọn chủ đề để học từ mới
   - **Luyện Phát Âm**: Nhập từ cần phân tích
   - **Luyện IELTS**: Writing (chấm điểm) + Speaking (mock test)

---

## 5. Cấu Trúc Dự Án

```
easye-ai/
├── src/                    # Frontend (Next.js)
│   ├── app/               # Pages
│   │   ├── page.tsx       # Homepage
│   │   ├── services/      # Services page
│   │   ├── login/         # Login/Register
│   │   └── dashboard/     # Protected pages
│   │       ├── conversation/
│   │       ├── writing/
│   │       ├── grammar/
│   │       ├── vocabulary/
│   │       ├── pronunciation/
│   │       └── ielts/
│   ├── components/        # UI Components
│   └── lib/               # API client, Auth context
├── backend/               # Backend (FastAPI)
│   ├── app/
│   │   ├── main.py       # FastAPI app
│   │   ├── config.py     # Settings
│   │   ├── database.py   # MongoDB connection
│   │   ├── models.py     # Pydantic models
│   │   ├── auth.py       # JWT + Google OAuth
│   │   ├── routers/      # API routes
│   │   └── services/     # AI service integrations
│   └── requirements.txt
└── package.json
```

---

## Troubleshooting

### "AI service unavailable"
- Kiểm tra API keys trong `.env` đã đúng chưa
- Gemini: Đảm bảo đã enable Generative AI API trong Google Cloud
- Groq: Kiểm tra rate limit (free tier có giới hạn)

### "MongoDB connection failed"
- Kiểm tra connection string
- Đảm bảo IP đã được whitelist trong Atlas
- Kiểm tra username/password

### "Google login không hoạt động"
- Kiểm tra Google Client ID đã đúng
- Đảm bảo redirect URI đã được thêm trong Google Console
- Frontend `.env.local` phải có `NEXT_PUBLIC_GOOGLE_CLIENT_ID`

### PowerShell "scripts disabled"
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```
Hoặc dùng `cmd /c "npm run dev"` thay thế.
