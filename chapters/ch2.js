const chapter2 = {
    id: 2,
    title: "Nhập liệu, Định dạng & Cell",
    theory: [
        {
            title: "Các kiểu dữ liệu trong Excel",
            content: `<strong>Excel nhận diện tự động các kiểu dữ liệu:</strong>
<table>
<tr><th>Kiểu</th><th>Ví dụ</th><th>Căn lề mặc định</th></tr>
<tr><td><strong>Số (Number)</strong></td><td>100, 3.14, -50</td><td>Phải</td></tr>
<tr><td><strong>Văn bản (Text)</strong></td><td>Nguyễn Văn A, ABC</td><td>Trái</td></tr>
<tr><td><strong>Ngày tháng (Date)</strong></td><td>14/05/2026, 2026-05-14</td><td>Phải</td></tr>
<tr><td><strong>Thời gian (Time)</strong></td><td>10:30:00, 2:45 PM</td><td>Phải</td></tr>
<tr><td><strong>Boolean</strong></td><td>TRUE, FALSE</td><td>Giữa</td></tr>
<tr><td><strong>Công thức</strong></td><td>=SUM(A1:A10)</td><td>Theo kết quả</td></tr>
</table>
<div class="tip">Nếu số bị căn trái → Excel đang hiểu đó là text. Kiểm tra lại định dạng ô!</div>`
        },
        {
            title: "Định dạng Cell (Format Cells)",
            content: `<strong>Truy cập Format Cells:</strong> <code>Ctrl+1</code> hoặc chuột phải → Format Cells
<h4>Các tab trong Format Cells</h4>
<ul>
<li><strong>Number:</strong> Định dạng số, tiền tệ, phần trăm, ngày tháng</li>
<li><strong>Alignment:</strong> Căn lề, xoay text, wrap text, merge cells</li>
<li><strong>Font:</strong> Font chữ, cỡ chữ, màu, bold, italic</li>
<li><strong>Border:</strong> Đường viền ô</li>
<li><strong>Fill:</strong> Màu nền ô</li>
<li><strong>Protection:</strong> Khóa/mở khóa ô</li>
</ul>
<h4>Định dạng số thường dùng</h4>
<table>
<tr><th>Format</th><th>Hiển thị</th><th>Mã</th></tr>
<tr><td>Số nguyên</td><td>1,234</td><td><code>#,##0</code></td></tr>
<tr><td>Số thập phân</td><td>1,234.56</td><td><code>#,##0.00</code></td></tr>
<tr><td>Phần trăm</td><td>85.5%</td><td><code>0.0%</code></td></tr>
<tr><td>Tiền VNĐ</td><td>1,000,000 ₫</td><td><code>#,##0 "₫"</code></td></tr>
<tr><td>Ngày VN</td><td>14/05/2026</td><td><code>dd/mm/yyyy</code></td></tr>
</table>
<div class="warning">Merge Cells rất tiện nhưng gây lỗi khi Sort, Filter, Copy. Hạn chế sử dụng trong bảng dữ liệu!</div>`
        },
        {
            title: "Kỹ thuật nhập liệu nhanh",
            content: `<strong>Các mẹo nhập liệu hiệu quả:</strong>
<ul>
<li><strong>AutoFill:</strong> Kéo góc dưới phải ô để tự động điền dãy số, ngày, text pattern.</li>
<li><strong>Flash Fill (Ctrl+E):</strong> Excel tự nhận pattern và điền tự động (Excel 2013+).</li>
<li><strong>Paste Special (Ctrl+Alt+V):</strong> Dán chỉ giá trị, chỉ format, transpose...</li>
<li><strong>Find & Replace (Ctrl+H):</strong> Tìm và thay thế nhanh dữ liệu.</li>
<li><strong>Go To Special (Ctrl+G):</strong> Chọn các ô đặc biệt (blank, formulas, errors).</li>
</ul>
<h4>AutoFill patterns</h4>
<table>
<tr><th>Nhập ban đầu</th><th>AutoFill sẽ tạo</th></tr>
<tr><td>1, 2</td><td>3, 4, 5, 6...</td></tr>
<tr><td>T2</td><td>T3, T4, T5, T6, T7, CN</td></tr>
<tr><td>Jan</td><td>Feb, Mar, Apr...</td></tr>
<tr><td>Q1</td><td>Q2, Q3, Q4</td></tr>
</table>
<div class="tip">Flash Fill là tính năng "thần thánh" ít người biết. Thử nhập mẫu rồi bấm Ctrl+E!</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Định dạng bảng lương",
            content: `<strong>Tạo bảng lương đơn giản:</strong>
<ol>
<li>Tạo bảng với các cột: STT, Họ tên, Lương cơ bản, Phụ cấp, Tổng lương.</li>
<li>Nhập 5 nhân viên với lương từ 8,000,000 đến 15,000,000.</li>
<li>Định dạng cột lương: <code>#,##0 "₫"</code></li>
<li>Thêm border cho toàn bảng, header bold + màu nền xanh.</li>
<li>Merge cells cho tiêu đề "BẢNG LƯƠNG THÁNG 5/2026".</li>
</ol>`,
            type: "practice"
        },
        {
            title: "Bài tập: Flash Fill",
            content: `<strong>Sử dụng Flash Fill để tách/ghép dữ liệu:</strong>
<ol>
<li>Cột A chứa: "Nguyễn Văn An", "Trần Thị Bình", "Lê Hoàng Cường".</li>
<li>Dùng Flash Fill tách riêng Họ (cột B) và Tên (cột C).</li>
<li>Cột D chứa email: tạo email dạng <code>an.nguyen@company.com</code> bằng Flash Fill.</li>
</ol>`,
            type: "exercise"
        }
    ],
    quiz: [
        {
            question: "Phím tắt mở Format Cells là gì?",
            options: ["Ctrl+F", "Ctrl+1", "Ctrl+D", "Ctrl+Shift+F"],
            correct: 1,
            explanation: "Ctrl+1 mở hộp thoại Format Cells nhanh nhất."
        },
        {
            question: "Khi nhập số nhưng Excel hiển thị căn trái, nguyên nhân là gì?",
            options: ["Ô bị khóa", "Excel hiểu đó là Text", "File bị lỗi", "Cột quá hẹp"],
            correct: 1,
            explanation: "Số căn trái = Excel đang xem đó là text. Kiểm tra format hoặc dấu ' đằng trước."
        },
        {
            question: "Flash Fill sử dụng phím tắt nào?",
            options: ["Ctrl+F", "Ctrl+E", "Ctrl+D", "Ctrl+R"],
            correct: 1,
            explanation: "Ctrl+E kích hoạt Flash Fill (Excel 2013 trở lên)."
        },
        {
            question: "Tại sao nên hạn chế Merge Cells trong bảng dữ liệu?",
            options: ["Làm chậm file", "Gây lỗi khi Sort/Filter", "Không in được", "Tốn bộ nhớ"],
            correct: 1,
            explanation: "Merge Cells gây lỗi nghiêm trọng khi Sort, Filter, Copy/Paste dữ liệu."
        },
        {
            question: "Mã định dạng '#,##0 \"₫\"' hiển thị số như thế nào?",
            options: ["1234₫", "1,234 ₫", "₫1,234", "1.234 ₫"],
            correct: 1,
            explanation: "Mã #,##0 \"₫\" hiển thị số có dấu phân cách hàng nghìn và ký hiệu ₫ phía sau."
        }
    ]
};

