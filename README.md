# Blog Thọ Nguyễn

Blog cá nhân tại https://nlt95.github.io, dựng bằng Astro, tự đưa lên GitHub Pages mỗi khi có thay đổi trên nhánh `main` (khoảng 2 phút).

## Đăng bài mới

Tạo một file `.md` trong `src/content/posts/`. Tên file là đường dẫn bài, viết không dấu, nối bằng gạch ngang, ví dụ `lai-kep.md` → `https://nlt95.github.io/bai-viet/lai-kep/`.

Đầu file:

```
---
title: Tên bài viết
description: Một hai câu tóm tắt, hiện ở danh sách bài và khi chia sẻ link.
date: 2026-12-20
category: dau-tu        # trading | dau-tu | tho-nguyen-life | ke-sach-hay | dao-phat
cover: bac-thang        # bac-thang | la-bo-de | sach-mo | ca-phe | danh-muc | nen-gia | vong-tron
featured: false         # true để hiện ở "Những bài nổi bật"
draft: false            # true để cất bài, chưa đăng
---

Nội dung bài. Dùng `## Tiêu đề` cho các mục (tự vào mục lục),
`> câu trích` cho câu nổi bật,
và <aside>ghi bên lề</aside> cho ghi chú màu đỏ.
```

## Sửa thông tin chung

- Tên, mô tả, link Facebook/Telegram/TikTok/email: `src/lib/site.ts`
- Sách trên kệ và "Sách hay tháng này": `src/data/books.ts`
- Ảnh của bạn: thay file `public/tho.svg` (hoặc thêm `public/tho.jpg` rồi đổi đường dẫn)
- Trang Giới thiệu: `src/pages/gioi-thieu.astro`

## Chạy thử trên máy

```
npm install
npm run dev
```
