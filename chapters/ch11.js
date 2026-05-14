const chapter11 = {
    id: 11,
    title: "Power Pivot & Data Model",
    theory: [
        {
            title: "Power Pivot là gì?",
            content: `<strong>Power Pivot là engine xử lý dữ liệu lớn tích hợp trong Excel</strong>, cho phép xây dựng Data Model với nhiều bảng liên kết.
<h4>So sánh Pivot Table thường vs Power Pivot</h4>
<table>
<tr><th>Tiêu chí</th><th>Pivot Table</th><th>Power Pivot</th></tr>
<tr><td>Nguồn dữ liệu</td><td>1 bảng</td><td>Nhiều bảng liên kết</td></tr>
<tr><td>Dung lượng</td><td>≤ 1 triệu dòng</td><td>Hàng trăm triệu dòng</td></tr>
<tr><td>Tính toán</td><td>SUM, COUNT, AVG</td><td>DAX (ngôn ngữ riêng)</td></tr>
<tr><td>Relationships</td><td>Không hỗ trợ</td><td>Hỗ trợ quan hệ bảng</td></tr>
</table>
<h4>Kích hoạt Power Pivot</h4>
<pre><code>File → Options → Add-ins → COM Add-ins → Go
→ Tick "Microsoft Power Pivot for Excel"</code></pre>
<div class="tip">Power Pivot là nền tảng cho Power BI. Học Power Pivot = chuẩn bị sẵn cho Power BI!</div>`
        },
        {
            title: "DAX - Data Analysis Expressions",
            content: `<strong>DAX là ngôn ngữ công thức của Power Pivot:</strong>
<h4>Hàm DAX cơ bản</h4>
<table>
<tr><th>Hàm DAX</th><th>Công dụng</th><th>Ví dụ</th></tr>
<tr><td><code>CALCULATE</code></td><td>Tính toán có điều kiện</td><td><code>CALCULATE(SUM([Sales]), [Region]="North")</code></td></tr>
<tr><td><code>SUMX</code></td><td>Tổng theo hàng</td><td><code>SUMX(Sales, [Qty]*[Price])</code></td></tr>
<tr><td><code>RELATED</code></td><td>Tra cứu từ bảng liên kết</td><td><code>RELATED(Products[Name])</code></td></tr>
<tr><td><code>DISTINCTCOUNT</code></td><td>Đếm giá trị duy nhất</td><td><code>DISTINCTCOUNT([CustomerID])</code></td></tr>
<tr><td><code>DIVIDE</code></td><td>Chia an toàn (tránh #DIV/0!)</td><td><code>DIVIDE([Profit],[Revenue],0)</code></td></tr>
</table>
<h4>Measures vs Calculated Columns</h4>
<table>
<tr><th>Measures</th><th>Calculated Columns</th></tr>
<tr><td>Tính theo context (filter)</td><td>Tính 1 lần cho mỗi hàng</td></tr>
<tr><td>Không tốn bộ nhớ lưu trữ</td><td>Tốn bộ nhớ</td></tr>
<tr><td>Dùng trong Values của Pivot</td><td>Dùng trong Rows/Columns/Filter</td></tr>
</table>
<div class="warning">Luôn ưu tiên dùng Measures thay Calculated Columns khi có thể!</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Data Model nhiều bảng",
            content: `<ol>
<li>Tạo 3 bảng: Products (Mã SP, Tên, Nhóm), Orders (Mã ĐH, Ngày, Mã SP, SL), Customers (Mã KH, Tên, Khu vực).</li>
<li>Import vào Data Model qua Power Query.</li>
<li>Tạo Relationships trong Power Pivot.</li>
<li>Tạo Measure: Total Revenue, Order Count.</li>
<li>Tạo Pivot Table từ Data Model.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Power Pivot xử lý được bao nhiêu dòng dữ liệu?",
            options: ["1 triệu", "10 triệu", "Hàng trăm triệu", "Không giới hạn"],
            correct: 2,
            explanation: "Power Pivot sử dụng engine xDAX có thể xử lý hàng trăm triệu dòng dữ liệu."
        },
        {
            question: "DAX là viết tắt của gì?",
            options: ["Data Access Extension", "Data Analysis Expressions", "Dynamic Analytical XML", "Database Access Exchange"],
            correct: 1,
            explanation: "DAX = Data Analysis Expressions, ngôn ngữ công thức của Power Pivot và Power BI."
        },
        {
            question: "Hàm CALCULATE trong DAX dùng để làm gì?",
            options: ["Tính tổng đơn giản", "Tính toán có bộ lọc/điều kiện", "Đếm số dòng", "Tạo bảng mới"],
            correct: 1,
            explanation: "CALCULATE là hàm mạnh nhất DAX, cho phép tính toán trong context có bộ lọc."
        },
        {
            question: "Nên ưu tiên dùng Measures hay Calculated Columns?",
            options: ["Calculated Columns", "Measures", "Cả hai như nhau", "Tùy phiên bản Excel"],
            correct: 1,
            explanation: "Measures không tốn bộ nhớ lưu trữ và tính theo context, nên luôn ưu tiên."
        },
        {
            question: "Power Pivot là nền tảng cho công cụ nào?",
            options: ["Power Automate", "Power BI", "Power Apps", "Power Point"],
            correct: 1,
            explanation: "Power Pivot và DAX là nền tảng trực tiếp cho Power BI Desktop."
        }
    ]
};

