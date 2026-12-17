# Ôn thi AI Thực Chiến

Site Astro tĩnh, mỗi ngày học thêm một bài. Trình bày theo blog `D:\devopags\web` (mục lục bài bên trái, mục lục "Trên trang này" bên phải, các mục đánh số), màu mặc định hồng nhạt, bo góc.

## Chạy

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # xuất ra dist/
```

## Thêm một bài mới

1. Tạo file `src/pages/bai-viet/<slug>.astro`. Chép `ai-chatbot-agent.astro` làm mẫu: bọc trong `<ArticleShell slug="...">`, mỗi mục là một `<ArticleSection id number title>`.
2. Thêm một mục vào `lessons` trong `src/data/series.ts`. Điền `module` (A, B, C, D hoặc E) để bài tự hiện đúng nhóm ở trang chủ và mục lục bên trái. Mã bài là chữ của module cộng số thứ tự trong module: A1, A2, B1…
3. Ảnh để trong `public/images/<bai>/`, chèn bằng `<Figure>` kèm chú thích và nguồn.
4. Câu hỏi tự kiểm tra: thêm vào `src/data/quiz.ts`, rồi chèn `<Check id="..." />`.

## Thành phần dùng trong bài

| Thành phần | Dùng để |
| --- | --- |
| `ArticleSection` | Một mục có số thứ tự và tiêu đề |
| `Figure` | Ảnh có chú thích và dòng ghi nguồn |
| `DataTable` | Bảng so sánh |
| `Callout` | Ghi chú: `info`, `tip`, `warn` |
| `CodeBlock` | Đoạn code có nút sao chép, thêm `output` để hiện kết quả in ra |
| `Check` | Câu trắc nghiệm có giải thích |
| `Exercise` | Bài tập tự luận, chỉ có đề |

## Ảnh của bài 1 (Wikimedia Commons)

- "AI-ML-DL", Avimanyu786, CC BY-SA 4.0
- "ELIZA conversation", phạm vi công cộng
- "Chatbot Arena main UI", LMSYS Org, phạm vi công cộng
- "GenAI Agent", Marxav, CC BY-SA 4.0

Chi tiết trong `public/images/bai-1/credits.json`.

## Thư mục `_backup/`

Bản cũ trước khi làm lại (lộ trình 14 ngày, 4 bài tóm tắt module, luyện nhanh, phòng thi, câu hỏi chia sẻ...). Không được build. Muốn đưa trang nào trở lại thì chép về `src/pages/bai-viet/` và thêm vào `series.ts`.
