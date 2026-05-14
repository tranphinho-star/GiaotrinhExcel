const chapter4 = {
    id: 4,
    title: "Hàm nâng cao (INDEX-MATCH, SUMIFS...)",
    theory: [
        {
            title: "INDEX-MATCH: Thay thế hoàn hảo cho VLOOKUP",
            content: `<strong>INDEX-MATCH linh hoạt hơn VLOOKUP rất nhiều:</strong>
<pre><code>=INDEX(cột_trả_về, MATCH(giá_trị_tìm, cột_tìm, 0))
=INDEX(C2:C100, MATCH(F2, A2:A100, 0))</code></pre>
<h4>So sánh VLOOKUP vs INDEX-MATCH</h4>
<table>
<tr><th>Tiêu chí</th><th>VLOOKUP</th><th>INDEX-MATCH</th></tr>
<tr><td>Tìm sang trái</td><td>❌ Không</td><td>✅ Được</td></tr>
<tr><td>Tốc độ (dữ liệu lớn)</td><td>Chậm</td><td>Nhanh hơn</td></tr>
<tr><td>Thêm/xóa cột</td><td>Có thể sai</td><td>Không ảnh hưởng</td></tr>
<tr><td>Độ phức tạp</td><td>Đơn giản</td><td>Phức tạp hơn</td></tr>
</table>
<div class="tip">INDEX-MATCH là "chuẩn vàng" cho tra cứu dữ liệu. Hãy tập sử dụng thay VLOOKUP!</div>`
        },
        {
            title: "Hàm SUMIFS, COUNTIFS, AVERAGEIFS",
            content: `<strong>Các hàm tính toán có nhiều điều kiện:</strong>
<pre><code>=SUMIFS(sum_range, criteria_range1, criteria1, [criteria_range2, criteria2], ...)
=SUMIFS(D:D, A:A, "Kho A", B:B, ">=01/01/2026")</code></pre>
<table>
<tr><th>Hàm</th><th>Công dụng</th></tr>
<tr><td><code>SUMIFS</code></td><td>Tổng có nhiều điều kiện</td></tr>
<tr><td><code>COUNTIFS</code></td><td>Đếm có nhiều điều kiện</td></tr>
<tr><td><code>AVERAGEIFS</code></td><td>Trung bình có nhiều điều kiện</td></tr>
<tr><td><code>MAXIFS</code></td><td>Giá trị lớn nhất có điều kiện (2019+)</td></tr>
<tr><td><code>MINIFS</code></td><td>Giá trị nhỏ nhất có điều kiện (2019+)</td></tr>
</table>
<h4>Wildcard trong điều kiện</h4>
<ul>
<li><code>*</code> — bất kỳ chuỗi nào: <code>"*excel*"</code> tìm chứa "excel"</li>
<li><code>?</code> — 1 ký tự bất kỳ: <code>"A?C"</code> tìm ABC, AXC...</li>
</ul>`
        },
        {
            title: "Hàm Text và Date nâng cao",
            content: `<h4>Hàm xử lý Text</h4>
<table>
<tr><th>Hàm</th><th>Công dụng</th><th>Ví dụ</th></tr>
<tr><td><code>LEFT</code></td><td>Lấy ký tự từ trái</td><td><code>=LEFT("Excel",2)</code> → "Ex"</td></tr>
<tr><td><code>RIGHT</code></td><td>Lấy ký tự từ phải</td><td><code>=RIGHT("Excel",3)</code> → "cel"</td></tr>
<tr><td><code>MID</code></td><td>Lấy ký tự giữa</td><td><code>=MID("Excel",2,3)</code> → "xce"</td></tr>
<tr><td><code>TEXT</code></td><td>Chuyển số thành text format</td><td><code>=TEXT(A1,"dd/mm/yyyy")</code></td></tr>
<tr><td><code>TEXTJOIN</code></td><td>Nối nhiều chuỗi</td><td><code>=TEXTJOIN(", ",TRUE,A1:A5)</code></td></tr>
</table>
<h4>Hàm Date</h4>
<table>
<tr><th>Hàm</th><th>Công dụng</th></tr>
<tr><td><code>TODAY()</code></td><td>Ngày hiện tại</td></tr>
<tr><td><code>NOW()</code></td><td>Ngày giờ hiện tại</td></tr>
<tr><td><code>DATEDIF</code></td><td>Khoảng cách giữa 2 ngày</td></tr>
<tr><td><code>EOMONTH</code></td><td>Ngày cuối tháng</td></tr>
<tr><td><code>NETWORKDAYS</code></td><td>Số ngày làm việc</td></tr>
</table>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: INDEX-MATCH",
            content: `<ol>
<li>Tạo bảng sản phẩm: Mã SP, Tên SP, Nhóm, Giá bán.</li>
<li>Dùng INDEX-MATCH để tra cứu Tên SP từ Mã SP.</li>
<li>Dùng INDEX-MATCH tra cứu "ngược" - từ Tên SP tìm Mã SP.</li>
<li>So sánh kết quả với VLOOKUP.</li>
</ol>`,
            type: "practice"
        },
        {
            title: "Bài tập: SUMIFS báo cáo doanh thu",
            content: `<ol>
<li>Tạo bảng doanh thu: Ngày, Khu vực, Sản phẩm, Doanh số.</li>
<li>Nhập 20 dòng dữ liệu mẫu.</li>
<li>Tính tổng doanh thu theo Khu vực bằng SUMIFS.</li>
<li>Đếm số đơn hàng theo Sản phẩm bằng COUNTIFS.</li>
<li>Tính doanh thu trung bình theo tháng bằng AVERAGEIFS.</li>
</ol>`,
            type: "exercise"
        }
    ],
    quiz: [
        {
            question: "INDEX-MATCH có thể tìm sang trái không?",
            options: ["Không", "Có", "Chỉ khi dùng VBA", "Chỉ trong Excel 365"],
            correct: 1,
            explanation: "INDEX-MATCH có thể tra cứu bất kỳ hướng nào, không giới hạn trái-phải như VLOOKUP."
        },
        {
            question: "Hàm nào tính tổng có nhiều điều kiện?",
            options: ["SUMIF", "SUMIFS", "TOTALIF", "SUM"],
            correct: 1,
            explanation: "SUMIFS hỗ trợ nhiều cặp criteria_range/criteria. SUMIF chỉ hỗ trợ 1 điều kiện."
        },
        {
            question: "Ký tự wildcard * trong COUNTIFS có nghĩa gì?",
            options: ["Nhân", "Bất kỳ chuỗi nào", "Bắt buộc", "Kết thúc"],
            correct: 1,
            explanation: "* đại diện cho bất kỳ chuỗi ký tự nào. VD: \"*excel*\" tìm ô chứa từ excel."
        },
        {
            question: "Hàm TODAY() trả về giá trị gì?",
            options: ["Ngày giờ hiện tại", "Chỉ ngày hiện tại", "Chỉ giờ hiện tại", "Năm hiện tại"],
            correct: 1,
            explanation: "TODAY() trả về ngày hiện tại (không có giờ). NOW() trả về cả ngày lẫn giờ."
        },
        {
            question: "=MID(\"Microsoft\",6,4) trả về kết quả gì?",
            options: ["Micro", "osof", "soft", "croso"],
            correct: 2,
            explanation: "MID lấy 4 ký tự bắt đầu từ vị trí thứ 6 của 'Microsoft' → 'soft'."
        }
    ]
};

