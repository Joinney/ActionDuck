# ActionDuck — Tối Nay Ăn Vịt Quay (3D Battle Royale)

Game Battle Royale 3D chạy trực tiếp trên trình duyệt (30–100 người chơi, nhảy dù, 2 bản đồ đảo Cổ điển & Viễn chinh, nhiều hiệu ứng thời tiết, 4 mức đồ họa lên tới Siêu cao với bóng đổ 4K, MSAA 4x, Ambient Occlusion & God Rays), hỗ trợ chuột + bàn phím, gamepad và cảm ứng mobile.

Dự án đã được chuẩn hóa sang kiến trúc **Vite** với tài nguyên tách rời (`HTML`, `CSS` theo module, `JS` engine và các model 3D `.glb` tải theo nhu cầu).

## Cấu trúc dự án

```text
ActionDuck/
├── index.html                        # HTML sạch, cấu hình SEO & PWA
├── package.json                      # Scripts dev / build / preview
├── vite.config.js                    # Cấu hình Vite build
├── public/
│   ├── manifest.webmanifest          # PWA manifest (toàn màn hình trên mobile)
│   ├── _headers                      # Cache headers cho Cloudflare Pages / Netlify
│   └── assets/
│       ├── favicon-*.png             # Favicon & Apple Touch Icon
│       └── chars/
│           ├── manifest.json         # Cấu hình danh sách nhân vật 3D
│           ├── *.glb                 # Mô hình nhân vật 3D (tải lazy theo lựa chọn)
│           └── thumbs/*.webp         # Ảnh xem trước nhân vật
└── src/
    ├── main.js                       # Entry point khởi chạy CSS & game engine
    ├── game/
    │   └── engine.js                 # Core 3D game engine (Three.js + gameplay)
    └── styles/
        ├── base.css                  # Biến CSS, reset & lớp nền
        ├── menu.css                  # Giao diện menu chính, chọn nhân vật, modal
        ├── hud.css                   # HUD trong trận, minimap, balo, ống ngắm, tổng kết
        └── touch.css                 # Điều khiển cảm ứng & responsive mobile
```

## Cách chạy & build

Yêu cầu **Node.js 18+**.

```bash
# 1. Cài đặt dependencies
npm install

# 2. Chạy môi trường phát triển (Hot Reload)
npm run dev

# 3. Build bản production vào thư mục dist/
npm run build

# 4. Chạy thử bản production build cục bộ
npm run preview
```

## Mức đồ họa có sẵn

Trong mục **Cài đặt → Đồ họa** (hoặc tham số URL `?q=ultra`):
- **Thấp (`low`)**: Tối ưu cho điện thoại / máy cấu hình nhẹ.
- **Trung bình (`medium`)**: MSAA 2x, bóng đổ 2K, AO + God Rays.
- **Cao (`high` — mặc định PC)**: MSAA 4x, bóng đổ 4K, mật độ cỏ cao.
- **Siêu cao (`ultra`)**: Độ phân giải pixelRatio 2x, MSAA 4x, bóng đổ 4K tầm xa, mật độ cỏ tối đa.

## Triển khai (Deploy)

Chạy `npm run build` rồi deploy thư mục `dist/` lên bất kỳ nền tảng static hosting nào (Cloudflare Pages, Vercel, Netlify, GitHub Pages). File `public/_headers` đã cấu hình sẵn `Cache-Control: immutable` cho các file `.glb`, `.webp` và bundle có hash.
