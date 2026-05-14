const chapter12 = {
    id: 12,
    title: "Macro & Giới thiệu VBA",
    theory: [
        {
            title: "Macro là gì?",
            content: `<strong>Macro là chuỗi hành động được ghi lại và phát lại tự động.</strong>
<h4>Khi nào nên dùng Macro?</h4>
<ul>
<li>Công việc lặp đi lặp lại hàng ngày/tuần</li>
<li>Format báo cáo theo mẫu cố định</li>
<li>Import/Export dữ liệu theo quy trình</li>
<li>Tạo báo cáo tự động từ dữ liệu thô</li>
</ul>
<h4>Ghi Macro</h4>
<ol>
<li>Vào <code>View → Macros → Record Macro</code></li>
<li>Đặt tên, phím tắt, mô tả</li>
<li>Thực hiện các thao tác cần ghi</li>
<li><code>View → Macros → Stop Recording</code></li>
</ol>
<div class="tip">Lưu file dạng .xlsm (Macro-Enabled Workbook) để giữ Macro. File .xlsx không lưu được Macro!</div>
<div class="warning">Bật tab Developer: File → Options → Customize Ribbon → tick Developer.</div>`
        },
        {
            title: "Giới thiệu VBA Editor",
            content: `<strong>VBA (Visual Basic for Applications) là ngôn ngữ lập trình của Excel.</strong>
<h4>Mở VBA Editor</h4>
<pre><code>Alt+F11  // Mở VBA Editor
// hoặc Developer → Visual Basic</code></pre>
<h4>Cấu trúc VBA Editor</h4>
<ul>
<li><strong>Project Explorer:</strong> Danh sách modules, sheets, forms</li>
<li><strong>Properties Window:</strong> Thuộc tính của đối tượng</li>
<li><strong>Code Window:</strong> Viết code VBA</li>
<li><strong>Immediate Window (Ctrl+G):</strong> Debug và test nhanh</li>
</ul>
<h4>Sub đầu tiên</h4>
<pre><code>Sub HelloWorld()
    MsgBox "Chào mừng đến với VBA!", vbInformation, "Excel VBA"
End Sub</code></pre>
<div class="tip">Dùng F5 để chạy Sub, F8 để chạy từng dòng (debug).</div>`
        },
        {
            title: "Các đối tượng cơ bản trong VBA",
            content: `<h4>Hệ thống đối tượng Excel VBA</h4>
<pre><code>Application → Workbooks → Worksheets → Range/Cells</code></pre>
<table>
<tr><th>Đối tượng</th><th>Mô tả</th><th>Ví dụ</th></tr>
<tr><td><code>Application</code></td><td>Ứng dụng Excel</td><td><code>Application.ScreenUpdating = False</code></td></tr>
<tr><td><code>Workbook</code></td><td>File Excel</td><td><code>ThisWorkbook.Save</code></td></tr>
<tr><td><code>Worksheet</code></td><td>Sheet</td><td><code>Sheets("Data").Select</code></td></tr>
<tr><td><code>Range</code></td><td>Vùng ô</td><td><code>Range("A1:B10").Value</code></td></tr>
<tr><td><code>Cells</code></td><td>Ô đơn lẻ</td><td><code>Cells(1,1).Value = "Hello"</code></td></tr>
</table>
<pre><code>' Ví dụ đọc/ghi dữ liệu
Sub ReadWrite()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet1")
    
    ' Đọc giá trị
    Dim name As String
    name = ws.Range("A1").Value
    
    ' Ghi giá trị
    ws.Range("B1").Value = "Xin chào " & name
    
    ' Đọc/ghi bằng Cells(row, col)
    ws.Cells(2, 1).Value = Date
End Sub</code></pre>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Ghi và chạy Macro",
            content: `<ol>
<li>Bật tab Developer trong Ribbon.</li>
<li>Ghi Macro format bảng: Bold header, border, auto-fit column.</li>
<li>Gán phím tắt Ctrl+Shift+F cho Macro.</li>
<li>Mở VBA Editor, xem code được tạo tự động.</li>
<li>Viết Sub MsgBox "Hello VBA" và chạy bằng F5.</li>
<li>Lưu file dạng .xlsm.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "File Excel lưu Macro phải dùng đuôi gì?",
            options: [".xlsx", ".xlsm", ".xls", ".xlsb"],
            correct: 1,
            explanation: ".xlsm = Macro-Enabled Workbook. File .xlsx không lưu được Macro."
        },
        {
            question: "Phím tắt mở VBA Editor là gì?",
            options: ["Ctrl+F11", "Alt+F11", "F11", "Shift+F11"],
            correct: 1,
            explanation: "Alt+F11 mở Visual Basic for Applications Editor."
        },
        {
            question: "Cells(3,2) tương đương Range nào?",
            options: ["A3", "B3", "C2", "B2"],
            correct: 1,
            explanation: "Cells(row, col) = Cells(3, 2) = hàng 3 cột 2 = ô B3."
        },
        {
            question: "Phím nào chạy từng dòng code VBA (debug)?",
            options: ["F5", "F8", "F9", "F10"],
            correct: 1,
            explanation: "F8 = Step Into, chạy từng dòng. F5 = Run, chạy toàn bộ Sub."
        },
        {
            question: "Application.ScreenUpdating = False dùng để làm gì?",
            options: ["Tắt Excel", "Tắt cập nhật màn hình (tăng tốc)", "Ẩn sheet", "Khóa file"],
            correct: 1,
            explanation: "Tắt ScreenUpdating giúp Macro chạy nhanh hơn vì Excel không vẽ lại màn hình."
        }
    ]
};

