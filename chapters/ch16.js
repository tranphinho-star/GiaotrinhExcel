const chapter16 = {
    id: 16,
    title: "VBA - Kết nối Database (SQL Server, Access)",
    theory: [
        {
            title: "Kết nối SQL Server từ VBA",
            content: `<strong>Sử dụng ADODB để kết nối database:</strong>
<pre><code>' Thêm reference: Microsoft ActiveX Data Objects 6.1

Sub ConnectSQLServer()
    Dim conn As New ADODB.Connection
    Dim rs As New ADODB.Recordset
    
    ' Connection string
    conn.ConnectionString = "Provider=SQLOLEDB;" & _
        "Server=192.168.1.100;" & _
        "Database=ProductionDB;" & _
        "UID=sa;PWD=password123;"
    
    conn.Open
    
    ' Chạy query
    Dim sql As String
    sql = "SELECT TOP 100 * FROM Orders WHERE OrderDate >= '2026-01-01'"
    
    rs.Open sql, conn
    
    ' Ghi dữ liệu vào Excel
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Data")
    ws.Range("A2").CopyFromRecordset rs
    
    ' Ghi header
    Dim i As Integer
    For i = 0 To rs.Fields.Count - 1
        ws.Cells(1, i + 1).Value = rs.Fields(i).Name
    Next i
    
    ' Đóng kết nối
    rs.Close
    conn.Close
    Set rs = Nothing
    Set conn = Nothing
End Sub</code></pre>
<div class="warning">Không hardcode password trong code! Dùng InputBox hoặc Windows Authentication khi có thể.</div>`
        },
        {
            title: "Kết nối Access Database",
            content: `<pre><code>Sub ConnectAccess()
    Dim conn As New ADODB.Connection
    Dim rs As New ADODB.Recordset
    
    ' Connection string cho Access
    conn.ConnectionString = "Provider=Microsoft.ACE.OLEDB.12.0;" & _
        "Data Source=C:\\Data\\Database.accdb;"
    conn.Open
    
    ' Query với tham số
    Dim sql As String
    sql = "SELECT * FROM Employees WHERE Department = 'IT'"
    
    rs.Open sql, conn
    
    ' Ghi vào sheet
    Sheets("Result").Range("A2").CopyFromRecordset rs
    
    rs.Close
    conn.Close
End Sub</code></pre>
<h4>Thực thi INSERT/UPDATE/DELETE</h4>
<pre><code>' Ghi dữ liệu vào database
Sub InsertData()
    Dim conn As New ADODB.Connection
    conn.Open "Provider=Microsoft.ACE.OLEDB.12.0;Data Source=C:\\Data\\DB.accdb;"
    
    Dim sql As String
    sql = "INSERT INTO Orders (CustomerID, Product, Quantity) " & _
          "VALUES ('KH001', 'Widget A', 50)"
    
    conn.Execute sql
    conn.Close
    MsgBox "Đã ghi dữ liệu!"
End Sub</code></pre>
<div class="tip">CopyFromRecordset là cách nhanh nhất để đổ dữ liệu từ database vào Excel!</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Import dữ liệu từ Access",
            content: `<ol>
<li>Tạo file Access với bảng Products và Orders.</li>
<li>Viết VBA kết nối và đọc danh sách Products vào Sheet1.</li>
<li>Viết VBA JOIN Products + Orders và hiển thị chi tiết đơn hàng.</li>
<li>Viết form nhập đơn hàng mới và INSERT vào Access.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Reference nào cần thêm để dùng ADODB?",
            options: ["Microsoft DAO", "Microsoft ActiveX Data Objects", "Microsoft Scripting Runtime", "Microsoft XML"],
            correct: 1,
            explanation: "Microsoft ActiveX Data Objects (ADO) cung cấp ADODB.Connection và ADODB.Recordset."
        },
        {
            question: "CopyFromRecordset làm gì?",
            options: ["Copy file", "Đổ dữ liệu từ Recordset vào Range", "Tạo bản sao database", "Copy format"],
            correct: 1,
            explanation: "Range.CopyFromRecordset đổ toàn bộ dữ liệu từ ADODB.Recordset vào vùng Excel."
        },
        {
            question: "Tại sao không nên hardcode password trong VBA code?",
            options: ["Code chạy chậm", "Lỗi bảo mật, ai cũng xem được", "Không hỗ trợ", "Quá dài"],
            correct: 1,
            explanation: "Code VBA có thể xem bằng Alt+F11. Hardcode password = lộ thông tin nhạy cảm."
        },
        {
            question: "Provider nào dùng để kết nối SQL Server?",
            options: ["Microsoft.ACE.OLEDB.12.0", "SQLOLEDB", "MSDASQL", "Microsoft.Jet.OLEDB.4.0"],
            correct: 1,
            explanation: "SQLOLEDB là provider cho SQL Server. ACE.OLEDB.12.0 cho Access."
        },
        {
            question: "conn.Execute sql dùng cho loại lệnh SQL nào?",
            options: ["Chỉ SELECT", "INSERT, UPDATE, DELETE", "Chỉ CREATE TABLE", "Tất cả"],
            correct: 1,
            explanation: "conn.Execute dùng cho action queries (INSERT/UPDATE/DELETE). SELECT dùng Recordset.Open."
        }
    ]
};

