const chapter6 = {
    id: 6,
    title: "Biểu đồ & Trực quan hóa dữ liệu",
    theory: [
        {
            title: "Các loại biểu đồ trong Excel",
            content: `<strong>Chọn đúng loại biểu đồ cho đúng mục đích:</strong>
<table>
<tr><th>Biểu đồ</th><th>Khi nào dùng</th><th>Ví dụ</th></tr>
<tr><td><strong>Column/Bar</strong></td><td>So sánh giá trị giữa các nhóm</td><td>Doanh thu theo tháng</td></tr>
<tr><td><strong>Line</strong></td><td>Xu hướng theo thời gian</td><td>Giá cổ phiếu, nhiệt độ</td></tr>
<tr><td><strong>Pie/Doughnut</strong></td><td>Tỷ lệ phần trăm (≤6 mục)</td><td>Cơ cấu doanh thu</td></tr>
<tr><td><strong>Scatter (XY)</strong></td><td>Mối tương quan 2 biến</td><td>Chi phí vs Doanh thu</td></tr>
<tr><td><strong>Combo</strong></td><td>Kết hợp nhiều loại</td><td>Cột doanh thu + Line tăng trưởng</td></tr>
<tr><td><strong>Waterfall</strong></td><td>Phân tích tăng/giảm</td><td>Lợi nhuận = Doanh thu - Chi phí</td></tr>
</table>
<div class="tip">Nguyên tắc vàng: Dữ liệu ≤ 6 mục → Pie chart. &gt; 6 mục → Bar chart. Theo thời gian → Line chart.</div>`
        },
        {
            title: "Tùy chỉnh biểu đồ chuyên nghiệp",
            content: `<strong>Biểu đồ đẹp = thông tin rõ ràng + thiết kế tối giản:</strong>
<ul>
<li><strong>Tiêu đề:</strong> Ngắn gọn, mô tả đúng nội dung</li>
<li><strong>Trục:</strong> Thêm label, đơn vị, format số phù hợp</li>
<li><strong>Chú thích (Legend):</strong> Đặt ở vị trí không che dữ liệu</li>
<li><strong>Data Labels:</strong> Hiển thị giá trị trực tiếp trên biểu đồ</li>
<li><strong>Gridlines:</strong> Giảm bớt hoặc làm mờ để không rối</li>
<li><strong>Màu sắc:</strong> Dùng palette nhất quán, tối đa 5-6 màu</li>
</ul>
<h4>Phím tắt biểu đồ</h4>
<table>
<tr><th>Phím</th><th>Chức năng</th></tr>
<tr><td><code>Alt+F1</code></td><td>Tạo biểu đồ nhanh trong sheet</td></tr>
<tr><td><code>F11</code></td><td>Tạo chart sheet mới</td></tr>
</table>
<div class="warning">Tránh dùng biểu đồ 3D! Biểu đồ 3D gây méo dữ liệu và khó đọc chính xác.</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Báo cáo doanh thu trực quan",
            content: `<ol>
<li>Tạo dữ liệu doanh thu 12 tháng cho 3 khu vực.</li>
<li>Tạo Column Chart so sánh doanh thu 3 khu vực.</li>
<li>Tạo Line Chart xu hướng theo tháng.</li>
<li>Tạo Pie Chart cơ cấu doanh thu cả năm.</li>
<li>Tạo Combo Chart: Cột doanh thu + Line % tăng trưởng.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Biểu đồ nào phù hợp nhất để thể hiện xu hướng theo thời gian?",
            options: ["Pie Chart", "Bar Chart", "Line Chart", "Scatter Plot"],
            correct: 2,
            explanation: "Line Chart là lựa chọn tốt nhất cho dữ liệu theo thời gian (time series)."
        },
        {
            question: "Tại sao nên tránh biểu đồ 3D?",
            options: ["Tốn bộ nhớ", "Gây méo dữ liệu, khó đọc", "Không in được", "Chỉ có trong Excel 365"],
            correct: 1,
            explanation: "Biểu đồ 3D tạo hiệu ứng phối cảnh làm méo tỷ lệ, người xem khó đọc chính xác giá trị."
        },
        {
            question: "Phím tắt nào tạo biểu đồ nhanh nhất?",
            options: ["Ctrl+F1", "Alt+F1", "F11", "Ctrl+Shift+F1"],
            correct: 1,
            explanation: "Alt+F1 tạo biểu đồ ngay trong sheet hiện tại. F11 tạo chart trên sheet mới."
        },
        {
            question: "Pie Chart nên dùng khi có tối đa bao nhiêu mục?",
            options: ["3 mục", "6 mục", "10 mục", "Không giới hạn"],
            correct: 1,
            explanation: "Pie Chart hiệu quả nhất khi ≤ 6 mục. Nhiều hơn sẽ rối và khó đọc."
        },
        {
            question: "Combo Chart kết hợp điều gì?",
            options: ["2 file Excel", "Nhiều loại biểu đồ", "Nhiều workbook", "Chart và PivotTable"],
            correct: 1,
            explanation: "Combo Chart kết hợp nhiều loại biểu đồ (VD: Column + Line) trên cùng một chart."
        }
    ]
};

