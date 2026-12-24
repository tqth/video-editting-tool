# video-editting-tool: hướng dẫn cho agent

Repo này gộp hai engine độc lập. Mỗi thư mục con là một "library root" riêng, có `core/`, `styles/`, `node_modules/` của nó. Không trộn file giữa hai bên và không chuyển thư mục ra ngoài: các trang nạp file bằng đường dẫn tuyệt đối tính từ gốc của engine.

## Chọn engine

1. Người dùng nêu tên template: tìm trong `explainer-video/styles/INDEX.md` và `lemo-opuscar/styles/README.md`, rồi dùng engine chứa nó.
2. Chưa nêu tên: explainer, bản đồ, dữ liệu, ra mắt sản phẩm, video dọc thì ưu tiên `explainer-video`; phim ngắn có chất liệu mỹ thuật thì ưu tiên `lemo-opuscar`. Gợi ý 2–3 template cụ thể.
3. Template hoạt hình và người que đã được bỏ có chủ đích (danh sách trong `README.md`). Đừng gợi ý chúng.

## Làm việc

- **explainer-video**: đọc `explainer-video/skills/explainer-video/SKILL.md`. `EXPLAINER_ROOT` là thư mục `explainer-video/` của repo này; không clone bản khác.
- **lemo-opuscar**: đọc `lemo-opuscar/AGENTS.md` và làm theo, chạy mọi lệnh từ trong `lemo-opuscar/`. `LIB` là thư mục đó.
- Chưa cài gói: chạy `npm run setup` ở gốc repo (thêm `voice` hoặc `music` khi phim cần).
- Phim của người dùng: `lemo-opuscar/films/<tên>/`, hoặc `out/` ở gốc. Không sửa `core/` hay `styles/` để làm phim.
