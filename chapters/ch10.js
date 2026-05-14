const chapter10 = {
    id: 10,
    title: "Power Query - Nâng cao & M Language",
    theory: [
        {
            title: "Kết nối nhiều nguồn dữ liệu",
            content: `<strong>Power Query hỗ trợ kết nối đa dạng:</strong>
<table>
<tr><th>Nguồn</th><th>Cách kết nối</th></tr>
<tr><td><strong>Folder</strong></td><td>Import tất cả file trong thư mục → tự động gộp</td></tr>
<tr><td><strong>SQL Server</strong></td><td>Get Data → From Database → SQL Server</td></tr>
<tr><td><strong>Web</strong></td><td>Get Data → From Web → nhập URL</td></tr>
<tr><td><strong>SharePoint</strong></td><td>Get Data → From Online Services → SharePoint</td></tr>
<tr><td><strong>JSON/XML</strong></td><td>Get Data → From File → JSON/XML</td></tr>
</table>
<h4>Merge Queries (JOIN)</h4>
<pre><code>// Tương tự SQL JOIN
// Home → Merge Queries
// Chọn 2 bảng và cột kết nối
// Loại Join: Left Outer, Right Outer, Full Outer, Inner, Anti</code></pre>
<h4>Append Queries (UNION)</h4>
<pre><code>// Gộp dữ liệu từ nhiều bảng cùng cấu trúc
// Home → Append Queries
// Chọn 2 hoặc nhiều bảng → gộp theo hàng</code></pre>
<div class="tip">Dùng Folder connection để tự động gộp tất cả file Excel/CSV trong 1 thư mục!</div>`
        },
        {
            title: "M Language cơ bản",
            content: `<strong>M Language là ngôn ngữ lập trình của Power Query:</strong>
<pre><code>// Xem/sửa M code: Home → Advanced Editor

// Cấu trúc cơ bản
let
    Source = Excel.CurrentWorkbook(){[Name="Table1"]}[Content],
    FilteredRows = Table.SelectRows(Source, each [Sales] > 1000),
    AddedColumn = Table.AddColumn(FilteredRows, "Profit",
        each [Revenue] - [Cost], type number)
in
    AddedColumn</code></pre>
<h4>Hàm M thường dùng</h4>
<table>
<tr><th>Hàm</th><th>Mô tả</th></tr>
<tr><td><code>Table.SelectRows</code></td><td>Lọc hàng theo điều kiện</td></tr>
<tr><td><code>Table.AddColumn</code></td><td>Thêm cột tính toán</td></tr>
<tr><td><code>Table.TransformColumns</code></td><td>Biến đổi dữ liệu trong cột</td></tr>
<tr><td><code>Table.NestedJoin</code></td><td>Join 2 bảng</td></tr>
<tr><td><code>Text.Combine</code></td><td>Nối chuỗi</td></tr>
<tr><td><code>Number.Round</code></td><td>Làm tròn số</td></tr>
</table>
<div class="warning">M Language phân biệt hoa thường! <code>Table</code> ≠ <code>table</code>.</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Gộp nhiều file Excel",
            content: `<ol>
<li>Tạo 3 file Excel: BanHang_T1.xlsx, BanHang_T2.xlsx, BanHang_T3.xlsx (cùng cấu trúc).</li>
<li>Đặt chung 1 thư mục.</li>
<li>Dùng Power Query: Get Data → From Folder.</li>
<li>Combine & Transform để gộp tất cả file.</li>
<li>Thêm cột Tháng từ tên file.</li>
<li>Close & Load về Pivot Table.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Merge Queries trong Power Query tương đương lệnh SQL nào?",
            options: ["INSERT", "UNION", "JOIN", "GROUP BY"],
            correct: 2,
            explanation: "Merge Queries = SQL JOIN, kết nối 2 bảng dựa trên cột chung."
        },
        {
            question: "Append Queries trong Power Query tương đương lệnh SQL nào?",
            options: ["JOIN", "UNION", "SELECT", "UPDATE"],
            correct: 1,
            explanation: "Append Queries = SQL UNION, gộp dữ liệu từ nhiều bảng theo hàng."
        },
        {
            question: "M Language có phân biệt chữ hoa chữ thường không?",
            options: ["Không", "Có", "Chỉ với tên biến", "Tùy cài đặt"],
            correct: 1,
            explanation: "M Language hoàn toàn case-sensitive. Table.SelectRows ≠ table.selectrows."
        },
        {
            question: "Kết nối From Folder cho phép làm gì?",
            options: ["Mở 1 file cụ thể", "Import tất cả file trong thư mục", "Tạo thư mục mới", "Nén file"],
            correct: 1,
            explanation: "From Folder import và gộp tất cả file cùng cấu trúc trong một thư mục."
        },
        {
            question: "Advanced Editor trong Power Query dùng để làm gì?",
            options: ["Sửa dữ liệu trực tiếp", "Xem và chỉnh sửa M code", "Tạo VBA macro", "Thiết kế giao diện"],
            correct: 1,
            explanation: "Advanced Editor hiển thị và cho phép chỉnh sửa toàn bộ M code của query."
        }
    ]
};

