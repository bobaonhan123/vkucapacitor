# 📝 MyTasks - To-Do List Application

Ứng dụng quản lý danh sách công việc (To-do List) đơn giản được xây dựng với **Vite + React + Ionic + Capacitor**, hỗ trợ lưu trữ dữ liệu cục bộ bằng **Capacitor Preferences Plugin**.

---

## 🎯 Tính năng chính

✅ **Xem danh sách công việc** - Hiển thị tất cả công việc với trạng thái rõ ràng  
➕ **Thêm công việc mới** - Tạo công việc với validation đầu vào  
🔄 **Đánh dấu hoàn thành/chưa hoàn thành** - Toggle trạng thái bằng một chạm  
🗑️ **Xóa công việc** - Vuốt sang trái để xóa  
💾 **Lưu trữ bền vững** - Dữ liệu tồn tại khi thoát và mở lại ứng dụng  
📱 **Hỗ trợ Android** - Build APK debug/release cho thiết bị Android  

---

## 🛠️ Công nghệ sử dụng

| Công nghệ | Mô tả |
|-----------|-------|
| **Vite** | Build tool nhanh cho web app hiện đại |
| **React 19** | UI framework với TypeScript |
| **Ionic React** | UI components cho mobile app |
| **Capacitor 7** | Native bridge để chạy trên Android/iOS |
| **@capacitor/preferences** | Plugin lưu trữ key-value cục bộ |
| **React Router v5** | Điều hướng giữa các màn hình |
| **Ionicons** | Icon library (✅, ⏳, ➕, 🗑️) |

---

## 📦 Cài đặt và chạy dự án

### Yêu cầu hệ thống

- **Node.js** 18+ và **npm** 9+
- **JDK 17** (đã cấu hình cho Java 17)
- **Android SDK** (nếu build APK từ command line)
- **Android Studio** (khuyên dùng để build và test trên emulator)

### 1. Clone và cài dependencies

```powershell
cd "c:\Users\hosyb\Workspace\University\MultiPlatform\middle"
npm install
```

### 2. Chạy ở chế độ development (web)

```powershell
npm run dev
```

Mở trình duyệt tại: `http://localhost:5173`

### 3. Build web assets

```powershell
npm run build
```

Kết quả nằm trong thư mục `dist/`.

### 4. Sync Capacitor (cập nhật Android project)

```powershell
npx cap sync android
```

Lệnh này:
- Copy web assets (`dist/`) vào Android project
- Cài đặt/cập nhật Capacitor plugins
- Tạo file `capacitor.config.json` trong Android assets

### 5. Build APK debug

```powershell
cd android
.\gradlew assembleDebug
```

APK debug sẽ nằm tại:
```
android\app\build\outputs\apk\debug\app-debug.apk
```

### 6. Cài APK lên thiết bị/emulator

```powershell
# Đảm bảo thiết bị Android đã bật USB debugging hoặc emulator đang chạy
adb install -r android\app\build\outputs\apk\debug\app-debug.apk
```

Hoặc copy file APK sang thiết bị và cài thủ công.

---

## 📱 Cấu trúc dự án

```
middle/
├── src/
│   ├── pages/
│   │   ├── Home.tsx          # Màn hình chính (danh sách công việc)
│   │   ├── Home.css
│   │   ├── AddTask.tsx       # Màn hình thêm công việc
│   │   └── AddTask.css
│   ├── types/
│   │   └── Task.ts           # Interface Task
│   ├── utils/
│   │   └── storage.ts        # Storage helper functions
│   ├── App.tsx               # Ionic Router setup
│   ├── main.tsx              # Entry point
│   └── index.css
├── android/                  # Android native project
├── capacitor.config.ts       # Capacitor configuration
├── package.json
├── vite.config.ts
└── README.md
```

---

## 🧩 Mô hình dữ liệu

### Task Interface

```typescript
interface Task {
  id: string;                  // UUID hoặc timestamp
  title: string;               // Tên công việc
  status: 'pending' | 'done';  // Trạng thái
}
```

### Storage Format (Capacitor Preferences)

```json
{
  "tasks": [
    {
      "id": "1731310150000",
      "title": "Học Capacitor Storage",
      "status": "done"
    },
    {
      "id": "1731310200000",
      "title": "Hoàn thiện ứng dụng MyTasks",
      "status": "pending"
    }
  ]
}
```

---

## 🎨 Giao diện

### Màn hình chính (Home)
- **Header:** "My Tasks" (màu primary)
- **Task List:** Danh sách công việc với icon trạng thái
  - ✅ Xanh lá (done)
  - ⏳ Vàng cam (pending)
- **FAB Button:** Nút ➕ góc dưới bên phải để thêm task
- **Swipe to Delete:** Vuốt sang trái hiển thị nút xóa 🗑️

### Màn hình thêm công việc (Add Task)
- **Header:** "Add Task" với nút Back
- **Input Field:** Nhập tên công việc
- **Validation:** Không cho phép lưu nếu tên trống
- **Buttons:** Save (primary) và Cancel (light)

---

## 🚀 Workflow phát triển

### Khi thay đổi code React/TypeScript:

```powershell
# 1. Build lại web assets
npm run build

# 2. Sync vào Android
npx cap sync android

# 3. (Optional) Rebuild APK
cd android
.\gradlew assembleDebug
```

### Khi thêm/xóa Capacitor plugins:

```powershell
npm install @capacitor/<plugin-name>
npx cap sync android
```

### Debug trên trình duyệt (khuyên dùng khi dev):

```powershell
npm run dev
```

Mở DevTools để inspect state và Preferences API.

---

## ⚙️ Cấu hình quan trọng

### capacitor.config.ts

```typescript
const config: CapacitorConfig = {
  appId: 'com.example.middle',
  appName: 'My App',
  webDir: 'dist'
};
```

**Lưu ý:**
- `appId`: Nên đổi thành package ID riêng (ví dụ: `com.yourcompany.mytasks`)
- `appName`: Tên hiển thị trên thiết bị
- `webDir`: Thư mục chứa web assets sau khi build

### Gradle Java Compatibility (android/build.gradle)

Đã cấu hình để dùng **Java 17**:

```gradle
subprojects {
    tasks.withType(org.gradle.api.tasks.compile.JavaCompile).configureEach {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
        options.encoding = 'UTF-8'
    }
}
```

Các file đã được patch:
- `android/build.gradle`
- `android/capacitor-cordova-android-plugins/build.gradle`
- `android/app/capacitor.build.gradle`
- `node_modules/@capacitor/android/capacitor/build.gradle`

---

## ✅ Acceptance Criteria (Đã hoàn thành)

| ID | Tiêu chí | Trạng thái |
|----|----------|-----------|
| AC1 | Hiển thị danh sách công việc từ Storage | ✅ Done |
| AC2 | Thêm công việc mới và lưu lại | ✅ Done |
| AC3 | Đánh dấu hoàn thành/chưa hoàn thành | ✅ Done |
| AC4 | Dữ liệu bền vững (thoát → mở lại) | ✅ Done |
| AC5 | Giao diện ổn định trên Android | ✅ Done |
| AC6 | Xóa công việc (swipe-to-delete) | ✅ Done |
| AC7 | Validation input (không cho lưu rỗng) | ✅ Done |

---

## 📚 Tài liệu tham khảo

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Ionic React Documentation](https://ionicframework.com/docs/react)
- [Capacitor Preferences Plugin](https://capacitorjs.com/docs/apis/preferences)
- [Vite Documentation](https://vite.dev)
- [React Router v5](https://v5.reactrouter.com)

---

## 🐛 Troubleshooting

### Lỗi: "invalid source release: 21"

**Nguyên nhân:** JDK máy bạn là 17 nhưng Gradle cố build với Java 21.

**Giải pháp:** Đã patch tất cả file Gradle để dùng Java 17 (xem phần Gradle Java Compatibility).

### Lỗi: Cannot find module '@ionic/react-router'

**Nguyên nhân:** Chưa cài package hoặc version conflict.

**Giải pháp:**
```powershell
npm install react-router-dom@5 @ionic/react-router --save --legacy-peer-deps
npm install --save-dev @types/react-router-dom
```

### APK không cài được

- Kiểm tra thiết bị đã bật "Install from unknown sources"
- Đảm bảo APK tương thích với API level của thiết bị (minSdkVersion = 23 / Android 6.0+)

---

## 📝 License

MIT License - Free to use for educational purposes.

---

## 👨‍💻 Author

**Môn học:** Multi-Platform Mobile Development  
**Ngày hoàn thành:** 11/11/2025

---

## 🎉 Kết luận

Dự án **MyTasks** đã hoàn thành đầy đủ các yêu cầu trong SRS:
- ✅ UI/UX đơn giản, dễ sử dụng với Ionic components
- ✅ Lưu trữ bền vững bằng Capacitor Preferences
- ✅ Tích hợp React Router cho navigation
- ✅ Build thành công APK debug cho Android
- ✅ Tương thích với JDK 17

**Ready to submit!** 🚀

