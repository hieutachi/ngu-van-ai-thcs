# HƯỚNG DẪN SỬ DỤNG THƯ MỤC HỒ SƠ KIỂM TRA – ĐÁNH GIÁ THEO LỚP
**Mẫu thực tế: Lớp 6A (40 học sinh) · Môn Ngữ văn 6 · Bài học đường đời đầu tiên (Tô Hoài)**

## 1. Ý nghĩa thiết kế thư mục này
Thư mục này là **mẫu lưu trữ chuẩn cho 01 lớp học cụ thể** (khi dạy lớp 6B, 6C, thầy cô chỉ cần nhân bản thư mục này và đổi tên thành `Lop_6B_...`).
Mỗi thư mục con được đánh số `01` → `06` đúng theo **trình tự thời gian của một bài dạy**, và bên trong mỗi giai đoạn đều sắp xếp thống nhất theo luồng 4 bước:
`[01 Hướng dẫn nhiệm vụ]` → `[02 Prompt mẫu]` → `[03 Input / Đề / Phiếu / Rubric]` → `[04-05 Bài HS & Kết quả thực tế]`.

## 2. Cấu trúc tổng thể 6 giai đoạn
- `00_HUONG_DAN_QUY_TRINH_VA_CACH_DUNG.docx`: Bản hướng dẫn chi tiết in để kẹp đầu bìa hồ sơ chuyên môn.
- `00_Danh_Sach_40_HS_Lop_6A_Theo_Doi_Tien_Trinh.csv`: Sổ theo dõi xuyên suốt từ đầu giờ đến sau kiểm tra của 40 em lớp 6A.
- `01_Truoc_Khi_Day_Chan_Doan_Dau_Vao/`: Chuẩn bị ngữ liệu, Prompt sinh phiếu đọc nhanh 5 phút, Phiếu A5 in sẵn & Kết quả chia cặp hỗ trợ.
- `02_Trong_Khi_Day_Danh_Gia_Qua_Trinh/`: Nhiệm vụ cặp đôi/nhóm 4 (CV 5512), Prompt tạo Checklist chấm chéo, Phiếu học tập & Biên bản chốt lỗi nóng tại lớp.
- `03_Ket_Thuc_Tiet_Ve_Ra_Cua/`: Mẫu in Vé ra cửa (4 phiếu/trang A4), Prompt tổng hợp nhanh phản hồi & Kết quả đếm 40 phiếu Lớp 6A.
- `04_Kiem_Tra_45_Phut_DGTX_Lay_Diem/`: **(Trọng tâm)** Chia tách 4 ngăn riêng biệt:
  + `02_Prompts_Kiem_Tra_Va_Cham_Bai/`: Prompt ra đề 40-30-30 & Prompt hỗ trợ nháp lời phê TT 22/2021.
  + `03_De_Bai_Va_Ma_Tran_Rubric/`: Đề in có dòng kẻ cho HS riêng, Ma trận & Rubric 0,25đ của GV riêng.
  + `04_Bai_Kiem_Tra_Cua_Hoc_Sinh_Input/`: Lưu bài làm của học sinh (bản gõ/chụp đã mã hóa mã số HS làm Input).
  + `05_Ket_Qua_Cham_Va_Bang_Diem_Lop_6A/`: Lưu phiếu chấm chi tiết từng câu, lời phê 2 vế và bảng điểm CSV cả lớp.
- `05_Thi_Dinh_Ki_Chuyen_Giao_Ngu_Lieu_Moi/`: Cách chọn truyện đồng thoại mới ngoài SGK (CV 3175), Prompt chuyển ma trận sang đề 90 phút (6đ Đọc + 4đ Viết) & Đề thi mẫu.
- `06_Danh_Gia_Tong_Hop_Bao_Cao_Chat_Luong/`: Phiếu học sinh tự sửa lỗi bằng mực xanh, Prompt phân tích điểm nghẽn từ bảng điểm & Báo cáo chất lượng bài giảng hoàn chỉnh gửi Tổ KHXH.

## 3. Quy tắc an toàn & đạo đức khi dùng với AI (Gemini / ChatGPT / Qoder)
1. **Chỉ dùng văn bản trong mục Input đã kiểm chứng SGK** — không nhờ AI tự nhớ lại văn bản để tránh AI bịa chi tiết.
2. **Che tên thật / thông tin nhạy cảm** khi dán bài học sinh lên công cụ AI công cộng (dùng mã `HS01`, `HS02` như trong thư mục `04_Bai_Kiem_Tra_Cua_Hoc_Sinh_Input`).
3. **AI chỉ nháp nhận xét theo Rubric — Giáo viên là người chốt điểm số và ký duyệt cuối cùng.**
