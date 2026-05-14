const chapter8 = {
    id: 8,
    title: "Pivot Table - Nâng cao",
    theory: [
        {
            title: "Slicers & Timeline",
            content: `<strong>Slicers là bộ lọc trực quan cho Pivot Table:</strong>
<ul>
<li><strong>Slicer:</strong> Nút bấm lọc nhanh (Insert → Slicer). Có thể kết nối nhiều Pivot Table.</li>
<li><strong>Timeline:</strong> Lọc theo thời gian bằng thanh trượt (chỉ cho field Date).</li>
</ul>
<h4>Kết nối Slicer với nhiều Pivot Table</h4>
<ol>
<li>Click phải Slicer → <code>Report Connections</code></li>
<li>Tick chọn các Pivot Table muốn kết nối</li>
<li>Khi lọc trên Slicer, tất cả Pivot Table liên kết đều thay đổi</li>
</ol>
<div class="tip">Slicers biến Pivot Table thành dashboard tương tác! Người dùng chỉ cần click để lọc.</div>`
        },
        {
            title: "Calculated Fields & Grouping",
            content: `<h4>Calculated Field (Trường tính toán)</h4>
<pre><code>// Tạo: PivotTable Analyze → Fields, Items & Sets → Calculated Field
// Ví dụ: Lợi nhuận = Doanh thu - Chi phí
Profit = Revenue - Cost

// Ví dụ: Tỷ suất lợi nhuận
MarginPct = Profit / Revenue</code></pre>
<h4>Grouping (Nhóm dữ liệu)</h4>
<table>
<tr><th>Loại</th><th>Cách làm</th></tr>
<tr><td><strong>Nhóm ngày</strong></td><td>Click phải Date → Group → Months/Quarters/Years</td></tr>
<tr><td><strong>Nhóm số</strong></td><td>Click phải Number → Group → Starting/Ending/By</td></tr>
<tr><td><strong>Nhóm tùy chỉnh</strong></td><td>Chọn nhiều item → Group Selection</td></tr>
</table>
<div class="warning">Calculated Field chỉ hỗ trợ phép tính đơn giản. Cần tính phức tạp → dùng Power Pivot (Chương 11).</div>`
        },
        {
            title: "Pivot Chart & Drill-Down",
            content: `<strong>Pivot Chart liên kết trực tiếp với Pivot Table:</strong>
<ul>
<li>Tạo: <code>PivotTable Analyze → PivotChart</code></li>
<li>Khi lọc Pivot Table, Pivot Chart tự cập nhật và ngược lại</li>
<li>Có thể thêm Slicer cho Pivot Chart</li>
</ul>
<h4>Drill-Down (Đào sâu dữ liệu)</h4>
<ul>
<li><strong>Double-click</strong> vào ô giá trị → Excel tạo sheet mới chứa chi tiết dòng dữ liệu</li>
<li><strong>Expand/Collapse:</strong> Click +/- để mở rộng/thu gọn nhóm</li>
<li><strong>Show Details:</strong> Xem chi tiết tính toán</li>
</ul>
<div class="tip">Drill-Down rất hữu ích khi báo cáo cho sếp: tổng quan ở Pivot, double-click để xem chi tiết!</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Dashboard Pivot Table",
            content: `<ol>
<li>Từ dữ liệu chương 7, tạo 3 Pivot Table: theo Khu vực, theo Sản phẩm, theo Tháng.</li>
<li>Thêm 2 Slicers: Khu vực và Sản phẩm. Kết nối cả 3 Pivot Table.</li>
<li>Thêm Timeline cho trường Ngày.</li>
<li>Tạo Calculated Field: Lợi nhuận = Doanh thu - Chi phí.</li>
<li>Tạo Pivot Chart cho mỗi Pivot Table.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Slicer dùng để làm gì trong Pivot Table?",
            options: ["Sắp xếp dữ liệu", "Lọc trực quan bằng nút bấm", "Tạo biểu đồ", "Merge cells"],
            correct: 1,
            explanation: "Slicer cung cấp giao diện nút bấm để lọc Pivot Table một cách trực quan."
        },
        {
            question: "Calculated Field được tạo ở đâu?",
            options: ["Home → Insert Function", "PivotTable Analyze → Calculated Field", "Data → Validation", "Formulas → Name Manager"],
            correct: 1,
            explanation: "PivotTable Analyze → Fields, Items & Sets → Calculated Field."
        },
        {
            question: "Double-click vào ô giá trị trong Pivot Table sẽ xảy ra điều gì?",
            options: ["Mở Format Cells", "Tạo sheet chi tiết (Drill-Down)", "Sửa công thức", "Xóa dữ liệu"],
            correct: 1,
            explanation: "Drill-Down: Excel tạo sheet mới hiển thị tất cả dòng dữ liệu tạo nên giá trị đó."
        },
        {
            question: "Timeline filter dùng cho loại dữ liệu nào?",
            options: ["Text", "Number", "Date/Time", "Boolean"],
            correct: 2,
            explanation: "Timeline chỉ hoạt động với field Date, cho phép lọc theo thanh trượt thời gian."
        },
        {
            question: "Một Slicer có thể kết nối với bao nhiêu Pivot Table?",
            options: ["Chỉ 1", "Tối đa 3", "Không giới hạn", "Tối đa 10"],
            correct: 2,
            explanation: "Một Slicer có thể kết nối với nhiều Pivot Table qua Report Connections."
        }
    ]
};

