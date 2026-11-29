# Ngữ văn số · THCS — bản demo

Website tĩnh dành cho giảng viên Ngữ văn THCS: sáu phòng lab chạy ngay trên trình duyệt để thấy AI làm được gì, không làm được gì, và giáo viên giữ vai trò gì.

Không cần cài đặt, không cần tài khoản, không có bước build.

## Chạy thử trên máy

```bash
cd ngu-van-ai-thcs
python3 -m http.server 8080
```

Mở http://localhost:8080.

Không nên mở trực tiếp `index.html` bằng `file://` nếu muốn thử micro và một số API trình duyệt — hãy dùng server tĩnh.

## Đưa lên GitHub Pages

1. Tạo repository mới (ví dụ `ngu-van-ai-thcs`) và đẩy thư mục này lên nhánh `main`.
2. Vào **Settings → Pages → Build and deployment**.
3. Chọn **Deploy from a branch**, branch `main`, thư mục `/ (root)`, bấm **Save**.
4. Địa chỉ dạng `https://<tài-khoản>.github.io/ngu-van-ai-thcs/`.

Tệp `.nojekyll` đã có để GitHub Pages phục vụ nguyên trạng. Mọi đường dẫn đều tương đối nên chạy được ở thư mục con.

## Sáu phòng lab

| Lab | Việc làm | Cách chạy |
|---|---|---|
| 01 Dàn ý | Chọn đề mẫu hoặc nhập đề, nhận khung mở – thân – kết | Nội dung soạn sẵn 6 đề; đề tự nhập dùng khung chung |
| 02 Chấm nháp | Chấm theo 4 tiêu chí, kèm số liệu máy đã đếm | Thuật toán cục bộ (`js/algo.js`) |
| 03 Nghe – đọc | Máy đọc mẫu, micro nghe học sinh đọc và so khớp | Web Speech API (Chrome/Edge tốt nhất) |
| 04 Ba nhịp | Cùng một ngữ liệu, ba mức nâng đỡ / chuẩn / thử thách | Nội dung soạn sẵn |
| 05 Hỏi đáp | Trả lời từ văn bản, tô sáng câu nguồn, nói rõ khi không có | Truy xuất cục bộ + bộ hỏi đáp biên soạn |
| 06 Soi AI | Chỉ số “giống văn máy”, kèm cảnh báo không phải bằng chứng | Thống kê cục bộ |

Mọi kết quả đều ghi nhãn: **thuật toán**, **soạn sẵn**, hoặc **AI thật**.

## Kết nối AI thật (tùy chọn)

Vào mục lục → **Kết nối AI thật**, nhập:

- Base URL tương thích OpenAI, ví dụ `https://api.openai.com/v1`, `https://openrouter.ai/api/v1`, `https://api.groq.com/openai/v1`.
- Tên mô hình.
- Khóa API.

Khóa chỉ nằm trong trình duyệt (localStorage nếu chọn “Lưu khóa”, ngược lại chỉ trong phiên). Khi bật, lab 01, 02, 05 hiện thêm nút chạy bằng AI thật. Đừng dùng khóa của trường trên máy dùng chung.

## Cấu trúc

```
index.html          toàn bộ nội dung tĩnh, 9 chuyên mục (kèm Chuyên đề Kiểm tra & Đánh giá)
game-de-men.html    game đọc hiểu tương tác Ngữ văn 6 (Bài học đường đời đầu tiên)
css/style.css       thiết kế giấy ấm, responsive, chế độ lớp học, bản in
js/data.js          văn bản, dàn ý, phân hoá, prompt, thẻ Hán Việt, kịch bản gia sư
js/algo.js          thuật toán cục bộ: chấm, soi AI, truy xuất, so khớp giọng đọc
js/app.js           điều hướng, tiến độ, AI thật, thư viện prompt, gia sư, checklist
js/labs.js          nối sáu phòng lab
js/ktdg.js          chuyên đề Kiểm tra & Đánh giá 6 giai đoạn, soi dẫn chứng, chấm mẫu & báo cáo chất lượng
tai-lieu/           slide PPTX, bài giảng DOCX, đề đọc hiểu Ngữ văn 6 & hồ sơ chuyên đề KTĐG (.docx)
```

## Chỉnh nội dung

- Thêm/sửa đề, ngữ liệu, prompt, thẻ từ: sửa `js/data.js`.
- Thêm giáo án: sửa trực tiếp `index.html` (khối `<details class="lesson">`).
- Ngưỡng chấm và trọng số: `js/algo.js` (`scoreEssay`, `traceAI`).

## Lưu ý sư phạm

- Điểm chấm là **tham khảo**; giáo viên quyết định điểm cuối cùng.
- Phát hiện “dấu vết AI” là heuristic, **không phải bằng chứng gian lận**.
- Nhận dạng giọng nói có thể nghe nhầm; dùng để luyện nhịp, không để chấm điểm kỹ thuật.
- Văn bản trong demo là bản quyền công cộng hoặc do người biên soạn tự viết.

## Phím tắt

- `C`: bật/tắt chế độ lớp học (chữ lớn, ẩn mục lục).
- `/`: mở nhanh tìm kiếm prompt.
- `←` `→`: chuyển mục.
- `Esc`: đóng mục lục hoặc hộp thoại.

Tham khảo cách tổ chức từ [Nhịp Câu](https://ktzung.github.io/NhipCau/) và [AI for Math](https://ktzung.github.io/ai-for-math/#/1). Tinh thần khung năng lực AI của UNESCO (2024) và Chương trình GDPT 2018 môn Ngữ văn.
