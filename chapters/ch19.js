const chapter19 = {
    id: 19,
    title: "Dashboard & Báo cáo động",
    theory: [
        {
            title: "Nguyên tắc thiết kế Dashboard",
            content: `<strong>Dashboard hiệu quả = Đúng thông tin + Dễ đọc + Đẹp mắt</strong>
<h4>5 nguyên tắc vàng</h4>
<table>
<tr><th>#</th><th>Nguyên tắc</th><th>Chi tiết</th></tr>
<tr><td>1</td><td><strong>KPI rõ ràng</strong></td><td>Xác định 3-5 KPI quan trọng nhất hiển thị đầu trang</td></tr>
<tr><td>2</td><td><strong>Layout logic</strong></td><td>Từ tổng quan (trên) → chi tiết (dưới), trái → phải</td></tr>
<tr><td>3</td><td><strong>Màu sắc nhất quán</strong></td><td>Tối đa 3-4 màu. Xanh = tốt, Đỏ = cần chú ý</td></tr>
<tr><td>4</td><td><strong>Tương tác</strong></td><td>Slicer, dropdown để lọc. Không bắt user cuộn quá nhiều</td></tr>
<tr><td>5</td><td><strong>Tự cập nhật</strong></td><td>Kết nối nguồn dữ liệu, chỉ cần Refresh</td></tr>
</table>
<div class="tip">Dashboard tốt nhất là dashboard trên 1 trang, người xem hiểu ngay trong 5 giây!</div>`
        },
        {
            title: "Kỹ thuật xây dựng Dashboard",
            content: `<h4>Công cụ tạo Dashboard trong Excel</h4>
<ul>
<li><strong>Pivot Table + Pivot Chart:</strong> Nền tảng chính</li>
<li><strong>Slicers + Timeline:</strong> Bộ lọc tương tác</li>
<li><strong>Conditional Formatting:</strong> Data Bars, Icon Sets cho KPI</li>
<li><strong>Sparklines:</strong> Mini-chart trong ô (Insert → Sparklines)</li>
<li><strong>Form Controls:</strong> Dropdown, Scrollbar điều khiển</li>
<li><strong>Camera Tool:</strong> "Chụp" vùng dữ liệu làm hình động</li>
</ul>
<h4>Cấu trúc file Dashboard</h4>
<pre><code>Sheet "RawData"     → Dữ liệu thô (ẩn)
Sheet "Processed"   → Power Query output (ẩn)
Sheet "Dashboard"   → Giao diện hiển thị
Sheet "Settings"    → Các dropdown, tham số (ẩn)</code></pre>
<h4>Dynamic Named Ranges</h4>
<pre><code>// Formulas → Name Manager → New
// Tên: rngData
// Refers to:
=OFFSET(RawData!$A$1,0,0,COUNTA(RawData!$A:$A),5)</code></pre>
<div class="warning">Ẩn các sheet dữ liệu (Right-click → Hide). Chỉ hiển thị sheet Dashboard cho người dùng!</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Dashboard doanh thu hoàn chỉnh",
            content: `<ol>
<li>Tạo dữ liệu bán hàng 6 tháng (200+ dòng).</li>
<li>Xử lý bằng Power Query → load về Data Model.</li>
<li>Tạo 4 Pivot Table: Tổng doanh thu, theo Khu vực, theo Sản phẩm, theo Tháng.</li>
<li>Tạo Dashboard sheet: 3 KPI cards (Tổng DT, Đơn hàng, TB/đơn).</li>
<li>Thêm 3 biểu đồ + 2 Slicers + 1 Timeline.</li>
<li>Format chuyên nghiệp: logo, tiêu đề, màu sắc nhất quán.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Dashboard nên hiển thị tối đa bao nhiêu KPI chính?",
            options: ["1-2", "3-5", "10-15", "Không giới hạn"],
            correct: 1,
            explanation: "3-5 KPI quan trọng nhất. Quá nhiều sẽ khiến người xem bị overload thông tin."
        },
        {
            question: "Sparklines là gì?",
            options: ["Biểu đồ lớn", "Mini-chart hiển thị trong một ô", "Plugin Excel", "Loại font chữ"],
            correct: 1,
            explanation: "Sparklines là mini-chart nhỏ gọn hiển thị xu hướng ngay trong ô Excel."
        },
        {
            question: "Camera Tool trong Excel dùng để làm gì?",
            options: ["Chụp ảnh màn hình", "Tạo hình ảnh động liên kết vùng dữ liệu", "Quay video", "Scan tài liệu"],
            correct: 1,
            explanation: "Camera Tool tạo hình ảnh liên kết với vùng dữ liệu, tự cập nhật khi data thay đổi."
        },
        {
            question: "Tại sao nên ẩn sheet dữ liệu thô?",
            options: ["Tiết kiệm bộ nhớ", "Tránh user sửa nhầm dữ liệu", "Bắt buộc", "Tăng tốc file"],
            correct: 1,
            explanation: "Ẩn sheet dữ liệu giúp người dùng tập trung vào Dashboard, tránh sửa nhầm data."
        },
        {
            question: "Dynamic Named Range sử dụng hàm nào?",
            options: ["VLOOKUP", "OFFSET + COUNTA", "INDEX + MATCH", "SUMIFS"],
            correct: 1,
            explanation: "OFFSET + COUNTA tạo range tự mở rộng khi thêm dữ liệu mới."
        }
    ]
};

