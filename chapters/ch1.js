const chapter1 = {
    id: 1,
    title: "Giới thiệu Excel & Giao diện",
    theory: [
        {
            title: "Microsoft Excel là gì?",
            content: `<strong>Microsoft Excel là phần mềm bảng tính mạnh mẽ nhất thế giới</strong>, thuộc bộ Microsoft Office / Microsoft 365.
<h4>Ứng dụng chính của Excel</h4>
<table>
<tr><th>Lĩnh vực</th><th>Ứng dụng</th></tr>
<tr><td><strong>Kế toán</strong></td><td>Sổ sách, bảng lương, thuế, báo cáo tài chính</td></tr>
<tr><td><strong>Sản xuất</strong></td><td>Quản lý tồn kho, kế hoạch sản xuất, OEE</td></tr>
<tr><td><strong>Kinh doanh</strong></td><td>Doanh thu, KPI, phân tích khách hàng</td></tr>
<tr><td><strong>Kỹ thuật</strong></td><td>Tính toán, mô phỏng, biểu đồ kỹ thuật</td></tr>
<tr><td><strong>Giáo dục</strong></td><td>Bảng điểm, thống kê, nghiên cứu</td></tr>
</table>
<div class="tip">Excel được sử dụng bởi hơn 750 triệu người trên toàn thế giới. Đây là kỹ năng bắt buộc cho hầu hết mọi ngành nghề.</div>`,
            image: "images/ch1_excel_interface.webp",
            imageCaption: "Giao diện Microsoft Excel với Ribbon, Name Box, Formula Bar và Sheet Tabs"
        },
        {
            title: "Giao diện Excel chi tiết",
            content: `<strong>Các thành phần chính của cửa sổ Excel:</strong>
<ul>
<li><strong>Ribbon (Thanh công cụ):</strong> Chứa các tab Home, Insert, Page Layout, Formulas, Data, Review, View.</li>
<li><strong>Name Box:</strong> Hiển thị địa chỉ ô hiện tại (VD: A1, B5).</li>
<li><strong>Formula Bar:</strong> Hiển thị nội dung/công thức của ô đang chọn.</li>
<li><strong>Worksheet Area:</strong> Vùng làm việc với các hàng (1, 2, 3...) và cột (A, B, C...).</li>
<li><strong>Sheet Tabs:</strong> Chuyển đổi giữa các sheet trong workbook.</li>
<li><strong>Status Bar:</strong> Hiển thị SUM, AVERAGE, COUNT khi chọn nhiều ô.</li>
</ul>
<h4>Phím tắt quan trọng</h4>
<table>
<tr><th>Phím tắt</th><th>Chức năng</th></tr>
<tr><td><code>Ctrl+N</code></td><td>Tạo workbook mới</td></tr>
<tr><td><code>Ctrl+S</code></td><td>Lưu file</td></tr>
<tr><td><code>Ctrl+Z</code></td><td>Hoàn tác (Undo)</td></tr>
<tr><td><code>Ctrl+Home</code></td><td>Về ô A1</td></tr>
<tr><td><code>Ctrl+End</code></td><td>Đến ô cuối cùng có dữ liệu</td></tr>
<tr><td><code>F2</code></td><td>Chỉnh sửa ô</td></tr>
</table>
<div class="warning">Luôn nhớ Ctrl+S thường xuyên! Excel có thể crash và mất dữ liệu nếu không lưu.</div>`
        },
        {
            title: "Workbook, Worksheet và Cell",
            content: `<strong>3 khái niệm nền tảng trong Excel:</strong>
<table>
<tr><th>Khái niệm</th><th>Mô tả</th><th>Ví dụ</th></tr>
<tr><td><strong>Workbook</strong></td><td>File Excel chứa nhiều sheet</td><td><code>BaoCao.xlsx</code></td></tr>
<tr><td><strong>Worksheet</strong></td><td>Một trang tính trong workbook</td><td>Sheet1, Sheet2</td></tr>
<tr><td><strong>Cell (Ô)</strong></td><td>Giao điểm của cột và hàng</td><td>A1, B5, Z100</td></tr>
</table>
<h4>Giới hạn của Excel</h4>
<ul>
<li>Số hàng tối đa: <strong>1,048,576</strong></li>
<li>Số cột tối đa: <strong>16,384</strong> (A đến XFD)</li>
<li>Dung lượng file tối đa: Không giới hạn cứng nhưng khuyến nghị &lt; 50MB</li>
</ul>
<div class="tip">Mỗi worksheet có hơn 17 tỷ ô! Nhưng không nên dùng quá nhiều vì sẽ làm chậm file.</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Làm quen giao diện",
            content: `<strong>Mục tiêu:</strong> Nhận diện các thành phần giao diện Excel.
<ol>
<li>Mở Microsoft Excel, tạo workbook mới.</li>
<li>Xác định vị trí: Ribbon, Name Box, Formula Bar, Status Bar.</li>
<li>Click vào ô <code>C5</code>, quan sát Name Box hiển thị gì.</li>
<li>Nhập "Hello Excel" vào ô C5, quan sát Formula Bar.</li>
<li>Thêm 2 sheet mới, đổi tên thành "DuLieu" và "BaoCao".</li>
<li>Lưu file với tên <code>BaiTap01.xlsx</code>.</li>
</ol>`,
            type: "practice"
        },
        {
            title: "Bài tập: Phím tắt",
            content: `<strong>Thực hành sử dụng phím tắt:</strong>
<ol>
<li>Dùng <code>Ctrl+N</code> tạo workbook mới.</li>
<li>Nhập dữ liệu vào 10 ô bất kỳ.</li>
<li>Dùng <code>Ctrl+Home</code> để về A1.</li>
<li>Dùng <code>Ctrl+End</code> để đến ô cuối.</li>
<li>Dùng <code>Ctrl+Z</code> để undo 3 lần.</li>
<li>Dùng <code>Ctrl+S</code> để lưu file.</li>
</ol>`,
            type: "exercise"
        }
    ],
    quiz: [
        {
            question: "Excel thuộc bộ phần mềm nào?",
            options: ["Microsoft Office", "Adobe Creative Suite", "Google Workspace", "Apple iWork"],
            correct: 0,
            explanation: "Microsoft Excel là phần mềm bảng tính thuộc bộ Microsoft Office / Microsoft 365."
        },
        {
            question: "Số hàng tối đa trong một worksheet Excel là bao nhiêu?",
            options: ["65,536", "1,048,576", "16,384", "999,999"],
            correct: 1,
            explanation: "Từ Excel 2007 trở đi, mỗi worksheet hỗ trợ tối đa 1,048,576 hàng."
        },
        {
            question: "Phím tắt nào dùng để lưu file?",
            options: ["Ctrl+N", "Ctrl+Z", "Ctrl+S", "Ctrl+P"],
            correct: 2,
            explanation: "Ctrl+S (Save) dùng để lưu file hiện tại."
        },
        {
            question: "Name Box hiển thị thông tin gì?",
            options: ["Tên file", "Địa chỉ ô hiện tại", "Tên sheet", "Công thức"],
            correct: 1,
            explanation: "Name Box hiển thị địa chỉ ô đang được chọn (VD: A1, C5)."
        },
        {
            question: "Giao điểm giữa cột và hàng gọi là gì?",
            options: ["Worksheet", "Workbook", "Cell (Ô)", "Range"],
            correct: 2,
            explanation: "Cell (ô) là giao điểm của một cột và một hàng, VD: ô A1 là giao điểm cột A và hàng 1."
        }
    ]
};
