const chapter7 = {
    id: 7,
    title: "Pivot Table - Cơ bản",
    theory: [
        {
            title: "Pivot Table là gì?",
            content: `<strong>Pivot Table là công cụ phân tích dữ liệu mạnh nhất trong Excel</strong>, cho phép tóm tắt, nhóm và phân tích hàng ngàn dòng dữ liệu chỉ bằng kéo thả.
<h4>4 vùng của Pivot Table</h4>
<table>
<tr><th>Vùng</th><th>Chức năng</th><th>Ví dụ</th></tr>
<tr><td><strong>Rows</strong></td><td>Nhóm dữ liệu theo hàng</td><td>Khu vực, Phòng ban</td></tr>
<tr><td><strong>Columns</strong></td><td>Nhóm dữ liệu theo cột</td><td>Tháng, Quý</td></tr>
<tr><td><strong>Values</strong></td><td>Giá trị tính toán</td><td>SUM Doanh thu, COUNT Đơn hàng</td></tr>
<tr><td><strong>Filters</strong></td><td>Lọc toàn bộ Pivot</td><td>Năm, Sản phẩm</td></tr>
</table>
<h4>Yêu cầu dữ liệu nguồn</h4>
<ul>
<li>Hàng đầu tiên phải là <strong>tiêu đề cột</strong></li>
<li><strong>Không merge cells</strong> trong vùng dữ liệu</li>
<li>Không có <strong>hàng trống</strong> xen giữa</li>
<li>Mỗi cột chứa <strong>cùng một kiểu dữ liệu</strong></li>
</ul>
<div class="tip">Nên chuyển dữ liệu thành Table (Ctrl+T) trước khi tạo Pivot Table. Table sẽ tự động mở rộng khi thêm dữ liệu mới.</div>`
        },
        {
            title: "Tạo và sử dụng Pivot Table",
            content: `<strong>Cách tạo Pivot Table:</strong>
<ol>
<li>Chọn vùng dữ liệu hoặc click vào Table</li>
<li>Vào <code>Insert → PivotTable</code></li>
<li>Chọn vị trí: New Worksheet hoặc Existing Worksheet</li>
<li>Kéo thả các field vào 4 vùng (Rows, Columns, Values, Filters)</li>
</ol>
<h4>Các phép tính trong Values</h4>
<table>
<tr><th>Phép tính</th><th>Mô tả</th></tr>
<tr><td>Sum</td><td>Tổng cộng (mặc định cho số)</td></tr>
<tr><td>Count</td><td>Đếm (mặc định cho text)</td></tr>
<tr><td>Average</td><td>Trung bình cộng</td></tr>
<tr><td>Max / Min</td><td>Giá trị lớn nhất / nhỏ nhất</td></tr>
<tr><td>% of Grand Total</td><td>Phần trăm so với tổng</td></tr>
<tr><td>% of Column Total</td><td>Phần trăm so với tổng cột</td></tr>
</table>
<div class="warning">Nhớ Refresh Pivot Table (chuột phải → Refresh) khi dữ liệu nguồn thay đổi!</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Phân tích doanh thu bằng Pivot Table",
            content: `<ol>
<li>Tạo bảng dữ liệu bán hàng: Ngày, Khu vực, Nhân viên, Sản phẩm, Số lượng, Doanh thu.</li>
<li>Nhập ít nhất 30 dòng dữ liệu.</li>
<li>Tạo Pivot Table: Doanh thu theo Khu vực (Row) và Tháng (Column).</li>
<li>Thay đổi phép tính: Average, Count, % of Grand Total.</li>
<li>Thêm Filter theo Sản phẩm.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Pivot Table có mấy vùng chính?",
            options: ["2", "3", "4", "5"],
            correct: 2,
            explanation: "4 vùng: Rows, Columns, Values, Filters."
        },
        {
            question: "Dữ liệu nguồn cho Pivot Table KHÔNG được có gì?",
            options: ["Số âm", "Merge cells và hàng trống", "Nhiều sheet", "Công thức"],
            correct: 1,
            explanation: "Merge cells và hàng trống xen giữa sẽ khiến Pivot Table hoạt động sai."
        },
        {
            question: "Phím tắt nào chuyển dữ liệu thành Table trước khi tạo Pivot?",
            options: ["Ctrl+T", "Ctrl+P", "Ctrl+Shift+T", "Alt+T"],
            correct: 0,
            explanation: "Ctrl+T chuyển vùng dữ liệu thành Table, giúp Pivot Table tự mở rộng."
        },
        {
            question: "Khi dữ liệu nguồn thay đổi, cần làm gì với Pivot Table?",
            options: ["Tạo lại Pivot mới", "Refresh (làm mới)", "Xóa cache", "Không cần làm gì"],
            correct: 1,
            explanation: "Chuột phải → Refresh hoặc Data → Refresh All để cập nhật Pivot Table."
        },
        {
            question: "Phép tính mặc định khi kéo field số vào Values là gì?",
            options: ["Count", "Sum", "Average", "Max"],
            correct: 1,
            explanation: "Với field chứa số, Pivot Table mặc định dùng Sum. Với text, mặc định là Count."
        }
    ]
};

