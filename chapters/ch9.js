const chapter9 = {
    id: 9,
    title: "Power Query - Nhập & Biến đổi dữ liệu",
    theory: [
        {
            title: "Power Query là gì?",
            content: `<strong>Power Query (Get & Transform) là công cụ ETL tích hợp trong Excel</strong> để nhập, làm sạch và biến đổi dữ liệu.
<h4>Lợi ích của Power Query</h4>
<ul>
<li><strong>Tự động hóa:</strong> Lưu các bước xử lý, chỉ cần Refresh khi dữ liệu mới</li>
<li><strong>Không thay đổi nguồn:</strong> Dữ liệu gốc giữ nguyên, chỉ tạo bản sao đã xử lý</li>
<li><strong>Kết nối đa nguồn:</strong> Excel, CSV, Database, Web, API, thư mục...</li>
<li><strong>Giao diện kéo thả:</strong> Không cần viết code (nhưng hỗ trợ M language)</li>
</ul>
<h4>Mở Power Query</h4>
<pre><code>Data → Get Data → From File / From Database / From Web...
// hoặc
Data → From Table/Range (nếu dữ liệu đã trong Excel)</code></pre>
<div class="tip">Power Query là tính năng QUAN TRỌNG NHẤT cần học nếu bạn làm việc với dữ liệu lớn!</div>`
        },
        {
            title: "Các thao tác biến đổi cơ bản",
            content: `<h4>Thao tác thường dùng trong Power Query Editor</h4>
<table>
<tr><th>Thao tác</th><th>Mô tả</th></tr>
<tr><td><strong>Remove Columns</strong></td><td>Xóa cột không cần thiết</td></tr>
<tr><td><strong>Filter Rows</strong></td><td>Lọc dữ liệu theo điều kiện</td></tr>
<tr><td><strong>Sort</strong></td><td>Sắp xếp tăng/giảm</td></tr>
<tr><td><strong>Change Type</strong></td><td>Đổi kiểu dữ liệu (Text, Number, Date)</td></tr>
<tr><td><strong>Replace Values</strong></td><td>Thay thế giá trị</td></tr>
<tr><td><strong>Split Column</strong></td><td>Tách cột theo delimiter</td></tr>
<tr><td><strong>Merge Columns</strong></td><td>Ghép nhiều cột thành 1</td></tr>
<tr><td><strong>Add Column</strong></td><td>Thêm cột tính toán mới</td></tr>
<tr><td><strong>Unpivot</strong></td><td>Chuyển cột thành hàng</td></tr>
<tr><td><strong>Pivot</strong></td><td>Chuyển hàng thành cột</td></tr>
<tr><td><strong>Group By</strong></td><td>Nhóm và tính toán tổng hợp</td></tr>
</table>
<div class="warning">Mỗi bước xử lý được ghi lại trong Applied Steps. Có thể xóa, sửa hoặc sắp xếp lại các bước!</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Làm sạch dữ liệu với Power Query",
            content: `<ol>
<li>Tải file CSV dữ liệu bán hàng (hoặc tự tạo file CSV).</li>
<li>Import vào Power Query: Data → From Text/CSV.</li>
<li>Đổi kiểu dữ liệu các cột (Ngày, Số lượng, Giá).</li>
<li>Lọc bỏ hàng trống và giá trị lỗi.</li>
<li>Tách cột "Họ tên" thành "Họ" và "Tên".</li>
<li>Thêm cột "Thành tiền" = Số lượng × Giá.</li>
<li>Close & Load về Excel.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Power Query còn được gọi là gì?",
            options: ["Power BI", "Get & Transform", "Power Pivot", "Data Model"],
            correct: 1,
            explanation: "Power Query trong Excel còn gọi là Get & Transform Data (tab Data)."
        },
        {
            question: "Power Query có thay đổi dữ liệu nguồn gốc không?",
            options: ["Có, luôn thay đổi", "Không, chỉ tạo bản sao", "Tùy cài đặt", "Chỉ khi lưu file"],
            correct: 1,
            explanation: "Power Query tạo bản sao đã xử lý, dữ liệu nguồn gốc luôn được giữ nguyên."
        },
        {
            question: "Unpivot trong Power Query làm gì?",
            options: ["Xóa Pivot Table", "Chuyển cột thành hàng", "Tạo Pivot Chart", "Sắp xếp dữ liệu"],
            correct: 1,
            explanation: "Unpivot chuyển đổi dữ liệu từ dạng wide (nhiều cột) sang dạng long (nhiều hàng)."
        },
        {
            question: "Applied Steps trong Power Query là gì?",
            options: ["Danh sách file đã mở", "Lịch sử các bước xử lý", "Danh sách lỗi", "Macro đã ghi"],
            correct: 1,
            explanation: "Applied Steps ghi lại từng bước xử lý, có thể xóa/sửa/sắp xếp lại."
        },
        {
            question: "Khi dữ liệu nguồn cập nhật, cần làm gì trong Power Query?",
            options: ["Import lại từ đầu", "Chỉ cần Refresh", "Tạo query mới", "Xóa và làm lại"],
            correct: 1,
            explanation: "Chỉ cần Refresh (Data → Refresh All), Power Query sẽ chạy lại tất cả các bước."
        }
    ]
};

