const chapter20 = {
    id: 20,
    title: "Best Practices & Dự án tổng hợp",
    theory: [
        {
            title: "Best Practices trong Excel",
            content: `<strong>10 quy tắc vàng khi làm việc với Excel:</strong>
<table>
<tr><th>#</th><th>Quy tắc</th><th>Lý do</th></tr>
<tr><td>1</td><td><strong>Dùng Table (Ctrl+T)</strong></td><td>Tự mở rộng, tham chiếu structured</td></tr>
<tr><td>2</td><td><strong>Không merge cells</strong></td><td>Gây lỗi Sort, Filter, VBA</td></tr>
<tr><td>3</td><td><strong>1 loại dữ liệu/cột</strong></td><td>Tránh lỗi tính toán và Pivot</td></tr>
<tr><td>4</td><td><strong>Tách Data vs Report</strong></td><td>Sheet dữ liệu riêng, báo cáo riêng</td></tr>
<tr><td>5</td><td><strong>Dùng Named Ranges</strong></td><td>Công thức dễ đọc: =SUM(Revenue)</td></tr>
<tr><td>6</td><td><strong>Tránh Volatile Functions</strong></td><td>NOW(), OFFSET, INDIRECT → chậm file</td></tr>
<tr><td>7</td><td><strong>Document formulas</strong></td><td>Comment giải thích công thức phức tạp</td></tr>
<tr><td>8</td><td><strong>Backup thường xuyên</strong></td><td>OneDrive/SharePoint auto-save</td></tr>
<tr><td>9</td><td><strong>Error handling</strong></td><td>IFERROR, IFNA bọc công thức</td></tr>
<tr><td>10</td><td><strong>Validate input</strong></td><td>Data Validation cho mọi ô nhập liệu</td></tr>
</table>
<div class="tip">File Excel chuyên nghiệp = Cấu trúc tốt + Dễ bảo trì + Người khác hiểu được.</div>`
        },
        {
            title: "VBA Best Practices",
            content: `<h4>Code VBA sạch và hiệu quả</h4>
<pre><code>' ✅ DO: Tắt tính năng không cần thiết khi chạy macro
Sub OptimizedMacro()
    Application.ScreenUpdating = False
    Application.Calculation = xlCalculationManual
    Application.EnableEvents = False
    
    ' ... code xử lý ...
    
    Application.ScreenUpdating = True
    Application.Calculation = xlCalculationAutomatic
    Application.EnableEvents = True
End Sub

' ✅ DO: Error handling
Sub SafeCode()
    On Error GoTo ErrorHandler
    
    ' ... code ...
    
    Exit Sub
ErrorHandler:
    MsgBox "Lỗi: " & Err.Description, vbCritical
    ' Cleanup
    Application.ScreenUpdating = True
End Sub

' ❌ DON'T: Dùng Select/Activate
Sheets("Data").Select
Range("A1").Select
Selection.Value = "Hello"

' ✅ DO: Truy cập trực tiếp
Sheets("Data").Range("A1").Value = "Hello"</code></pre>
<div class="warning">KHÔNG BAO GIỜ dùng .Select/.Activate trong VBA production code! Luôn truy cập trực tiếp đối tượng.</div>`
        },
        {
            title: "Lộ trình phát triển tiếp theo",
            content: `<h4>Sau khi hoàn thành 20 chương</h4>
<table>
<tr><th>Hướng phát triển</th><th>Công cụ/Kỹ năng</th></tr>
<tr><td><strong>Data Analysis</strong></td><td>Power BI, Python (pandas), SQL</td></tr>
<tr><td><strong>Automation</strong></td><td>Power Automate, Python scripting, n8n</td></tr>
<tr><td><strong>Web Development</strong></td><td>Office Scripts (TypeScript), Office Add-ins</td></tr>
<tr><td><strong>Database</strong></td><td>SQL Server, PostgreSQL, MongoDB</td></tr>
<tr><td><strong>Cloud</strong></td><td>Azure, AWS, Google Cloud</td></tr>
</table>
<h4>Chứng chỉ Microsoft</h4>
<ul>
<li><strong>MO-210:</strong> Microsoft Excel (Associate)</li>
<li><strong>MO-211:</strong> Microsoft Excel Expert</li>
<li><strong>PL-300:</strong> Microsoft Power BI Data Analyst</li>
</ul>
<div class="tip">Excel là bước đệm tuyệt vời. Từ Excel, bạn có thể phát triển sang Power BI, Python, hoặc bất kỳ hướng nào!</div>`
        }
    ],
    exercises: [
        {
            title: "Dự án tổng hợp: Phần mềm quản lý kho",
            content: `<strong>Xây dựng phần mềm quản lý kho hoàn chỉnh:</strong>
<ol>
<li><strong>Data Layer:</strong> Bảng Sản phẩm, Nhập kho, Xuất kho (Power Query import).</li>
<li><strong>Business Logic:</strong> VBA tính tồn kho, cảnh báo hết hàng.</li>
<li><strong>UI Layer:</strong> UserForm nhập/xuất kho, tra cứu.</li>
<li><strong>Report Layer:</strong> Dashboard Pivot Table với Slicers.</li>
<li><strong>Email:</strong> Tự động gửi cảnh báo tồn kho thấp.</li>
<li><strong>Database:</strong> Lưu dữ liệu vào Access (backup).</li>
</ol>`,
            type: "real"
        },
        {
            title: "Bài tập: Code Review",
            content: `<strong>Review và cải thiện code VBA:</strong>
<ol>
<li>Xem lại tất cả VBA code đã viết từ chương 12-18.</li>
<li>Thêm Error Handling (On Error GoTo).</li>
<li>Thêm Application.ScreenUpdating = False/True.</li>
<li>Loại bỏ .Select/.Activate.</li>
<li>Thêm comment giải thích cho mỗi Sub/Function.</li>
</ol>`,
            type: "exercise"
        }
    ],
    quiz: [
        {
            question: "Tại sao không nên dùng .Select/.Activate trong VBA?",
            options: ["Không hỗ trợ", "Chạy chậm và dễ lỗi", "Không có IntelliSense", "File bị corrupt"],
            correct: 1,
            explanation: ".Select/.Activate chậm, dễ lỗi khi chạy ẩn, và không cần thiết. Luôn truy cập trực tiếp."
        },
        {
            question: "3 dòng code nào nên đặt ở đầu mọi macro?",
            options: ["Dim, Set, GoTo", "ScreenUpdating=False, Calculation=Manual, EnableEvents=False", "MsgBox, InputBox, Debug.Print", "Open, Read, Close"],
            correct: 1,
            explanation: "Tắt ScreenUpdating, Calculation, EnableEvents giúp macro chạy nhanh hơn đáng kể."
        },
        {
            question: "Volatile Functions (NOW, OFFSET) có vấn đề gì?",
            options: ["Kết quả sai", "Tính lại mỗi khi bất kỳ ô nào thay đổi", "Không lưu được", "Chỉ chạy 1 lần"],
            correct: 1,
            explanation: "Volatile Functions tính lại liên tục, làm chậm file khi có nhiều công thức."
        },
        {
            question: "On Error GoTo ErrorHandler dùng để làm gì?",
            options: ["Tạo bookmark", "Xử lý lỗi (Error Handling)", "Nhảy đến dòng code", "Lặp lại code"],
            correct: 1,
            explanation: "Error Handling bắt lỗi runtime, hiển thị thông báo thay vì crash chương trình."
        },
        {
            question: "Chứng chỉ Microsoft Excel Expert có mã gì?",
            options: ["MO-200", "MO-210", "MO-211", "PL-300"],
            correct: 2,
            explanation: "MO-211 = Excel Expert. MO-210 = Excel Associate. PL-300 = Power BI."
        }
    ]
};

