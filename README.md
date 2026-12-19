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

## Luyện đề

Trang `/luyen-de` (danh sách) và `/luyen-de/<mã đề>` (làm bài). Đề lấy từ [hieubui2409/ai20k-exam-prep](https://github.com/hieubui2409/ai20k-exam-prep), lưu ở `src/data/de/ai20k.json`; kiểu dữ liệu và nhóm đề ở `src/data/exams.ts`. Nội dung đề là Markdown có công thức `$...$`, được `src/lib/md.ts` chuyển sang HTML lúc build (KaTeX vẽ công thức, mermaid vẽ sơ đồ trên trình duyệt). Bài đang làm lưu trong localStorage, khóa `onthi-de-<mã đề>`.

Cách làm bài: chọn hoặc điền đáp án cho mọi câu (sửa thoải mái), bấm "Nộp bài". Sau khi nộp trang hiện điểm thang 10, kết quả từng phần, rồi xếp câu thành ba nhóm: câu sai (gồm câu bỏ trống, lời giải chi tiết mở sẵn), câu tự luận cần tự chấm (bấm Đạt hoặc Chưa đạt), câu đúng. Câu nào cũng phải có trường `long` (lời giải chi tiết, câu khó có bảng hoặc hình minh họa).

Ba đề ôn tập (`OT1`–`OT3`, 60 câu mỗi đề) ở `src/data/de/on-tap.json`, chỉ gồm nội dung bài A, C, D, E1–E2 (bỏ lập trình). Mỗi đề có 15 câu Toán, 15 câu AI, 18 câu an toàn và lập luận, 12 câu Machine Learning; 108 câu lấy từ ngân hàng đề trên (bỏ các câu về luật như EU AI Act, GDPR), 72 câu tự soạn (mã `OT-xx`).

Năm đề sát cấu trúc thi (`CT1`–`CT5`, 60 câu, 100 điểm, 90 phút) ở `src/data/de/sat-de.json`. `CT1`–`CT3` là ba đề "mô phỏng ngày thi" của [hungbil/AI-TEST](https://hungbil.github.io/AI-TEST/); `CT4`–`CT5` ghép theo cùng cấu trúc (A 20, B 20, C 12, D 8 câu) từ các đề khác của bộ đó, phần D bổ sung câu của [LysLama/vinuni-ai-thuc-chien](https://github.com/LysLama/vinuni-ai-thuc-chien). Hai đề nâng cao (`NC1`–`NC2`, khoảng 40 câu) ở `src/data/de/nang-cao.json`, chọn từ câu khó của LysLama, bỏ các câu ngoài phạm vi (kiến trúc Transformer, GIL, SQL, metaclass, điều khoản nghị định). Câu LysLama có mã `LY-xx`. Lời giải chi tiết của cả hai bộ được soạn lại (bước giải, hình minh họa, lý do từng phương án sai). Vị trí đáp án đúng được trộn đều trong mỗi đề.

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
