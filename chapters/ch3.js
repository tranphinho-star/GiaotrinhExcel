const chapter3 = {
    id: 3,
    title: "Công thức & Hàm cơ bản",
    theory: [
        {
            title: "Cấu trúc công thức Excel",
            content: `<strong>Mọi công thức Excel bắt đầu bằng dấu <code>=</code></strong>
<h4>Các toán tử cơ bản</h4>
<table>
<tr><th>Toán tử</th><th>Ý nghĩa</th><th>Ví dụ</th></tr>
<tr><td><code>+</code></td><td>Cộng</td><td><code>=A1+B1</code></td></tr>
<tr><td><code>-</code></td><td>Trừ</td><td><code>=A1-B1</code></td></tr>
<tr><td><code>*</code></td><td>Nhân</td><td><code>=A1*B1</code></td></tr>
<tr><td><code>/</code></td><td>Chia</td><td><code>=A1/B1</code></td></tr>
<tr><td><code>^</code></td><td>Lũy thừa</td><td><code>=A1^2</code></td></tr>
<tr><td><code>&</code></td><td>Nối chuỗi</td><td><code>=A1&" "&B1</code></td></tr>
</table>
<h4>Tham chiếu (Reference)</h4>
<table>
<tr><th>Loại</th><th>Ký hiệu</th><th>Khi copy</th></tr>
<tr><td>Tương đối</td><td><code>A1</code></td><td>Thay đổi theo vị trí</td></tr>
<tr><td>Tuyệt đối</td><td><code>$A$1</code></td><td>Không thay đổi</td></tr>
<tr><td>Hỗn hợp</td><td><code>$A1</code> hoặc <code>A$1</code></td><td>Cố định cột hoặc hàng</td></tr>
</table>
<div class="tip">Nhấn F4 khi đang chỉnh sửa tham chiếu để chuyển đổi nhanh giữa các loại tham chiếu!</div>`
        },
        {
            title: "Các hàm cơ bản nhất",
            content: `<h4>Hàm tính toán</h4>
<table>
<tr><th>Hàm</th><th>Công dụng</th><th>Ví dụ</th></tr>
<tr><td><code>SUM</code></td><td>Tính tổng</td><td><code>=SUM(A1:A10)</code></td></tr>
<tr><td><code>AVERAGE</code></td><td>Tính trung bình</td><td><code>=AVERAGE(B1:B10)</code></td></tr>
<tr><td><code>COUNT</code></td><td>Đếm ô có số</td><td><code>=COUNT(A:A)</code></td></tr>
<tr><td><code>COUNTA</code></td><td>Đếm ô không rỗng</td><td><code>=COUNTA(A:A)</code></td></tr>
<tr><td><code>MAX</code></td><td>Giá trị lớn nhất</td><td><code>=MAX(C1:C100)</code></td></tr>
<tr><td><code>MIN</code></td><td>Giá trị nhỏ nhất</td><td><code>=MIN(C1:C100)</code></td></tr>
</table>
<h4>Hàm IF</h4>
<pre><code>=IF(điều_kiện, giá_trị_đúng, giá_trị_sai)
=IF(A1>=8, "Giỏi", IF(A1>=6.5, "Khá", IF(A1>=5, "TB", "Yếu")))</code></pre>
<div class="warning">IF lồng nhau tối đa 64 cấp. Nếu quá 3-4 cấp, hãy cân nhắc dùng IFS hoặc SWITCH.</div>`
        },
        {
            title: "VLOOKUP & Hàm tra cứu",
            content: `<strong>VLOOKUP là hàm tra cứu phổ biến nhất:</strong>
<pre><code>=VLOOKUP(giá_trị_tìm, bảng_dò, cột_trả_về, kiểu_tìm)
=VLOOKUP(A2, $D$2:$F$100, 3, FALSE)</code></pre>
<h4>Các tham số VLOOKUP</h4>
<table>
<tr><th>Tham số</th><th>Giải thích</th></tr>
<tr><td><code>lookup_value</code></td><td>Giá trị cần tìm</td></tr>
<tr><td><code>table_array</code></td><td>Bảng dữ liệu chứa kết quả (cố định bằng $)</td></tr>
<tr><td><code>col_index_num</code></td><td>Số thứ tự cột trả về (bắt đầu từ 1)</td></tr>
<tr><td><code>range_lookup</code></td><td>FALSE = tìm chính xác, TRUE = tìm gần đúng</td></tr>
</table>
<div class="tip">Luôn dùng FALSE cho tham số cuối trừ khi bạn hiểu rõ tìm gần đúng. VLOOKUP chỉ tìm từ trái sang phải!</div>
<div class="warning">VLOOKUP không tìm được sang trái. Nếu cần, dùng INDEX-MATCH (Chương 4).</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Bảng điểm học sinh",
            content: `<ol>
<li>Tạo bảng điểm: STT, Họ tên, Toán, Lý, Hóa, Tổng, Trung bình, Xếp loại.</li>
<li>Nhập 10 học sinh, điểm từ 1-10.</li>
<li>Cột Tổng: <code>=SUM()</code>, Trung bình: <code>=AVERAGE()</code>.</li>
<li>Xếp loại: IF lồng (Giỏi ≥8, Khá ≥6.5, TB ≥5, Yếu).</li>
<li>Cuối bảng: MAX, MIN, AVERAGE cho mỗi môn.</li>
</ol>`,
            type: "practice"
        },
        {
            title: "Bài tập: VLOOKUP",
            content: `<ol>
<li>Tạo bảng mã hàng: Mã, Tên hàng, Đơn giá (Sheet "DanhMuc").</li>
<li>Tạo bảng đơn hàng: Mã hàng, Số lượng (Sheet "DonHang").</li>
<li>Dùng VLOOKUP tra Tên hàng và Đơn giá từ DanhMuc.</li>
<li>Tính Thành tiền = Số lượng × Đơn giá.</li>
</ol>`,
            type: "exercise"
        }
    ],
    quiz: [
        {
            question: "Mọi công thức Excel bắt đầu bằng ký tự nào?",
            options: ["#", "=", "+", "@"],
            correct: 1,
            explanation: "Tất cả công thức trong Excel đều bắt đầu bằng dấu = (bằng)."
        },
        {
            question: "Tham chiếu $A$1 thuộc loại nào?",
            options: ["Tương đối", "Tuyệt đối", "Hỗn hợp", "Tên vùng"],
            correct: 1,
            explanation: "$A$1 là tham chiếu tuyệt đối - cả cột và hàng đều được cố định khi copy."
        },
        {
            question: "Hàm nào đếm số ô KHÔNG rỗng?",
            options: ["COUNT", "COUNTA", "COUNTBLANK", "SUM"],
            correct: 1,
            explanation: "COUNTA đếm tất cả ô không rỗng (cả text và số). COUNT chỉ đếm ô chứa số."
        },
        {
            question: "VLOOKUP với tham số cuối là FALSE nghĩa là gì?",
            options: ["Tìm gần đúng", "Tìm chính xác", "Không phân biệt hoa thường", "Tìm ngược"],
            correct: 1,
            explanation: "FALSE = exact match (tìm chính xác). TRUE = approximate match (tìm gần đúng)."
        },
        {
            question: "Nhấn phím nào để chuyển đổi tham chiếu tương đối ↔ tuyệt đối?",
            options: ["F2", "F3", "F4", "F5"],
            correct: 2,
            explanation: "F4 chuyển đổi giữa A1 → $A$1 → A$1 → $A1 → A1."
        }
    ]
};

