# 📚 Flashcards App

Ứng dụng học từ vựng đơn giản bằng **React**.  
Bạn có thể thêm thẻ, học theo chế độ **Study** hoặc làm **Quiz** để ôn tập.

---

## 🚀 Cách chạy dự án

### 1. Tạo project React (nếu chưa có)
```bash
npx create-react-app flashcards-app
```

Hoặc nếu dùng **Vite** (nhanh hơn):
```bash
npm create vite@latest flashcards-app
cd flashcards-app
npm install
```

### 2. Chạy dự án
```bash
npm start
```

### 3. Build dự án (xuất bản)
```bash
npm run build
```

---

## 🛠️ Các file chính

- `src/FlashcardsApp.jsx`: Chứa code React chính.
- `src/index.css`: Chứa CSS tuỳ chỉnh để làm giao diện đẹp hơn.
- `public/`: Chứa các file tĩnh (favicon, index.html, ...).

---

## 🎮 Các chế độ trong App

- **Study Mode** 📖: Hiển thị danh sách thẻ (Anh → Việt).
- **Quiz Mode** 🎯: App sẽ hiển thị tiếng Việt, bạn nhập lại nghĩa tiếng Anh.

---

## 💾 Lưu dữ liệu

- Flashcards được lưu bằng **localStorage** trong trình duyệt.  
- Nghĩa là bạn tắt trình duyệt hoặc mở lại vẫn còn dữ liệu.  
- Tuy nhiên nếu bạn **clear cache** hoặc mở sang máy khác thì sẽ mất.  

👉 Có thể thêm tính năng **Export/Import JSON** để sao lưu sang máy khác.

---

## 📌 Các lệnh npm thường dùng

| Lệnh               | Ý nghĩa |
|--------------------|--------------------------------|
| `npm start`        | Chạy app ở chế độ development |
| `npm run build`    | Build app để deploy (xuất bản) |
| `npm test`         | Chạy test (nếu có viết test)   |
| `npm install`      | Cài đặt các dependency cần thiết |

---

## ✨ Tính năng mở rộng (gợi ý)

- [ ] Thêm form để nhập flashcard mới  
- [ ] Xóa/sửa flashcard  
- [ ] Import/Export dữ liệu JSON  
- [ ] Chấm điểm Quiz và lưu kết quả  
- [ ] Giao diện đẹp hơn với Tailwind CSS hoặc Bootstrap  

---

## 👩‍💻 Tác giả

- Dự án học tập React cơ bản – Flashcards App.
