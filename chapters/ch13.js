const chapter13 = {
    id: 13,
    title: "VBA - Biến, Vòng lặp & Điều kiện",
    theory: [
        {
            title: "Biến và kiểu dữ liệu VBA",
            content: `<strong>Khai báo biến đúng cách giúp code chạy nhanh và ít lỗi:</strong>
<pre><code>Option Explicit  ' Bắt buộc khai báo biến (đặt ở đầu module)

' Khai báo biến
Dim name As String
Dim age As Integer
Dim salary As Double
Dim isActive As Boolean
Dim startDate As Date
Dim ws As Worksheet
Dim rng As Range</code></pre>
<h4>Kiểu dữ liệu VBA</h4>
<table>
<tr><th>Kiểu</th><th>Mô tả</th><th>Phạm vi</th></tr>
<tr><td><code>Integer</code></td><td>Số nguyên nhỏ</td><td>-32,768 đến 32,767</td></tr>
<tr><td><code>Long</code></td><td>Số nguyên lớn</td><td>±2.1 tỷ</td></tr>
<tr><td><code>Double</code></td><td>Số thập phân</td><td>Rất lớn</td></tr>
<tr><td><code>String</code></td><td>Chuỗi ký tự</td><td>~2 tỷ ký tự</td></tr>
<tr><td><code>Boolean</code></td><td>True/False</td><td>True hoặc False</td></tr>
<tr><td><code>Date</code></td><td>Ngày tháng</td><td>01/01/100 đến 31/12/9999</td></tr>
<tr><td><code>Variant</code></td><td>Bất kỳ (chậm)</td><td>Tự động</td></tr>
</table>
<div class="warning">Luôn dùng Option Explicit! Tránh dùng Variant trừ khi bắt buộc.</div>`
        },
        {
            title: "Cấu trúc điều kiện",
            content: `<h4>If...Then...Else</h4>
<pre><code>If score >= 8 Then
    result = "Giỏi"
ElseIf score >= 6.5 Then
    result = "Khá"
ElseIf score >= 5 Then
    result = "Trung bình"
Else
    result = "Yếu"
End If</code></pre>
<h4>Select Case (tương tự Switch)</h4>
<pre><code>Select Case grade
    Case "A"
        MsgBox "Xuất sắc"
    Case "B", "C"
        MsgBox "Khá - Trung bình"
    Case Else
        MsgBox "Cần cố gắng"
End Select</code></pre>
<div class="tip">Select Case gọn hơn If lồng nhau khi có nhiều trường hợp.</div>`
        },
        {
            title: "Vòng lặp trong VBA",
            content: `<h4>For...Next</h4>
<pre><code>' Duyệt qua 100 hàng
Dim i As Long
For i = 1 To 100
    Cells(i, 1).Value = "Dòng " & i
Next i</code></pre>
<h4>For Each...Next</h4>
<pre><code>' Duyệt qua tất cả sheet
Dim ws As Worksheet
For Each ws In ThisWorkbook.Worksheets
    Debug.Print ws.Name
Next ws</code></pre>
<h4>Do While...Loop</h4>
<pre><code>' Duyệt đến khi gặp ô trống
Dim row As Long: row = 1
Do While Cells(row, 1).Value <> ""
    ' Xử lý dữ liệu
    row = row + 1
Loop</code></pre>
<h4>Ví dụ thực tế: Tô màu hàng chẵn</h4>
<pre><code>Sub ColorAlternateRows()
    Dim lastRow As Long
    lastRow = Cells(Rows.Count, 1).End(xlUp).Row
    
    Dim i As Long
    For i = 2 To lastRow
        If i Mod 2 = 0 Then
            Rows(i).Interior.Color = RGB(240, 255, 240)
        End If
    Next i
End Sub</code></pre>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Xử lý bảng điểm bằng VBA",
            content: `<ol>
<li>Viết Sub đọc điểm từ cột C (dòng 2 đến dòng cuối).</li>
<li>Dùng If xếp loại và ghi vào cột D.</li>
<li>Tô màu: Giỏi = xanh, Khá = vàng, TB = cam, Yếu = đỏ.</li>
<li>Cuối cùng hiển thị MsgBox tổng kết: bao nhiêu Giỏi, Khá, TB, Yếu.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Option Explicit để làm gì?",
            options: ["Tăng tốc code", "Bắt buộc khai báo biến", "Ẩn code", "Bảo vệ module"],
            correct: 1,
            explanation: "Option Explicit bắt buộc khai báo biến, giúp phát hiện lỗi chính tả tên biến."
        },
        {
            question: "Kiểu Variant có nhược điểm gì?",
            options: ["Không lưu được text", "Chạy chậm hơn các kiểu cụ thể", "Không dùng được trong For", "Giới hạn 255 ký tự"],
            correct: 1,
            explanation: "Variant linh hoạt nhưng chậm hơn vì Excel phải tự xác định kiểu dữ liệu."
        },
        {
            question: "Vòng lặp nào thích hợp để duyệt qua tất cả Worksheet?",
            options: ["For...Next", "For Each...Next", "Do While", "While...Wend"],
            correct: 1,
            explanation: "For Each duyệt qua collection (Worksheets, Ranges...) một cách tự nhiên."
        },
        {
            question: "Cells(Rows.Count, 1).End(xlUp).Row trả về gì?",
            options: ["Số cột cuối", "Dòng cuối có dữ liệu ở cột A", "Tổng số dòng", "Dòng đầu tiên"],
            correct: 1,
            explanation: "Đi từ dòng cuối cùng lên (xlUp) đến ô có dữ liệu → trả về số dòng cuối cùng có dữ liệu."
        },
        {
            question: "Select Case tương đương cấu trúc nào?",
            options: ["For loop", "If...ElseIf nhiều nhánh", "Do While", "With...End With"],
            correct: 1,
            explanation: "Select Case = Switch/If-ElseIf, gọn hơn khi có nhiều trường hợp xét."
        }
    ]
};

