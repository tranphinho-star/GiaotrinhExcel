const chapter5 = {
    id: 5,
    title: "Định dạng có điều kiện & Data Validation",
    theory: [
        {
            title: "Conditional Formatting (Định dạng có điều kiện)",
            content: `<strong>Tự động thay đổi màu sắc dựa trên giá trị ô:</strong>
<h4>Các loại Conditional Formatting</h4>
<ul>
<li><strong>Highlight Cell Rules:</strong> Tô màu ô theo điều kiện (Greater Than, Less Than, Equal To...)</li>
<li><strong>Top/Bottom Rules:</strong> Tô màu Top 10, Bottom 10%, Above Average...</li>
<li><strong>Data Bars:</strong> Thanh ngang trong ô thể hiện giá trị</li>
<li><strong>Color Scales:</strong> Gradient màu 2-3 màu theo giá trị</li>
<li><strong>Icon Sets:</strong> Mũi tên, đèn giao thông, rating stars</li>
<li><strong>Custom Formula:</strong> Dùng công thức riêng để xác định điều kiện</li>
</ul>
<h4>Ví dụ Custom Formula</h4>
<pre><code>// Tô đỏ hàng có doanh thu < mục tiêu
=$E2<$F2

// Tô xanh ô chứa ngày hôm nay
=A1=TODAY()

// Tô nền hàng chẵn (zebra stripes)
=MOD(ROW(),2)=0</code></pre>
<div class="tip">Custom Formula rất mạnh mẽ. Lưu ý tham chiếu: cố định cột ($A2) khi muốn áp dụng cho cả hàng.</div>`
        },
        {
            title: "Data Validation (Kiểm soát dữ liệu nhập)",
            content: `<strong>Data Validation giúp kiểm soát dữ liệu người dùng nhập vào:</strong>
<h4>Các loại Validation</h4>
<table>
<tr><th>Loại</th><th>Mô tả</th><th>Ví dụ</th></tr>
<tr><td><strong>List</strong></td><td>Dropdown chọn từ danh sách</td><td>Phòng ban: HR, IT, Sales</td></tr>
<tr><td><strong>Whole Number</strong></td><td>Chỉ cho phép số nguyên</td><td>Số lượng: 1-1000</td></tr>
<tr><td><strong>Decimal</strong></td><td>Số thập phân trong khoảng</td><td>Điểm: 0.0 - 10.0</td></tr>
<tr><td><strong>Date</strong></td><td>Ngày trong khoảng</td><td>01/01/2026 - 31/12/2026</td></tr>
<tr><td><strong>Text Length</strong></td><td>Giới hạn độ dài text</td><td>Mã SP: đúng 6 ký tự</td></tr>
<tr><td><strong>Custom</strong></td><td>Công thức tùy chỉnh</td><td><code>=ISNUMBER(A1)</code></td></tr>
</table>
<h4>Dependent Dropdown (Dropdown phụ thuộc)</h4>
<pre><code>// Dropdown Tỉnh → Dropdown Quận/Huyện
// Dùng INDIRECT kết hợp Named Range
=INDIRECT(A2)</code></pre>
<div class="warning">Nhớ thêm Input Message và Error Alert để hướng dẫn người dùng nhập đúng!</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Dashboard KPI",
            content: `<ol>
<li>Tạo bảng KPI: Nhân viên, Mục tiêu, Thực hiện, % Đạt.</li>
<li>Conditional Formatting: Data Bars cho cột % Đạt.</li>
<li>Icon Sets (đèn giao thông): Xanh ≥100%, Vàng ≥80%, Đỏ &lt;80%.</li>
<li>Custom Formula: Tô đỏ cả hàng khi % Đạt &lt; 50%.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Conditional Formatting nào tạo thanh ngang trong ô?",
            options: ["Highlight Cells", "Color Scales", "Data Bars", "Icon Sets"],
            correct: 2,
            explanation: "Data Bars hiển thị thanh ngang trong ô, độ dài tỷ lệ với giá trị."
        },
        {
            question: "Data Validation loại 'List' tạo ra gì?",
            options: ["Hộp thoại cảnh báo", "Dropdown chọn giá trị", "Màu nền ô", "Tooltip"],
            correct: 1,
            explanation: "List Validation tạo dropdown cho phép người dùng chọn từ danh sách định sẵn."
        },
        {
            question: "Công thức =MOD(ROW(),2)=0 trong Conditional Formatting làm gì?",
            options: ["Tô màu ô có số chẵn", "Tô màu hàng chẵn", "Tô màu cột chẵn", "Ẩn hàng chẵn"],
            correct: 1,
            explanation: "MOD(ROW(),2)=0 trả về TRUE cho các hàng chẵn → tạo hiệu ứng zebra stripes."
        },
        {
            question: "Hàm INDIRECT thường dùng với Data Validation để làm gì?",
            options: ["Tính toán", "Tạo dropdown phụ thuộc", "Kiểm tra lỗi", "Đếm ô"],
            correct: 1,
            explanation: "INDIRECT chuyển text thành tham chiếu, dùng để tạo dependent dropdown lists."
        },
        {
            question: "Trong Custom Formula cho Conditional Formatting, tham chiếu =$A2 có ý nghĩa gì?",
            options: ["Cố định cả cột và hàng", "Cố định cột, hàng thay đổi", "Cố định hàng, cột thay đổi", "Không cố định gì"],
            correct: 1,
            explanation: "=$A2 cố định cột A nhưng hàng thay đổi → áp dụng đúng cho từng hàng."
        }
    ]
};

