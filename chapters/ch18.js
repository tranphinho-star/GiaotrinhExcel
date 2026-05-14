const chapter18 = {
    id: 18,
    title: "VBA - Kết nối API & Web Services",
    theory: [
        {
            title: "HTTP Request từ VBA",
            content: `<strong>Gọi REST API từ Excel VBA:</strong>
<pre><code>Sub CallAPI()
    Dim http As Object
    Set http = CreateObject("MSXML2.XMLHTTP60")
    
    ' GET request
    http.Open "GET", "https://api.example.com/data", False
    http.setRequestHeader "Content-Type", "application/json"
    http.setRequestHeader "Authorization", "Bearer YOUR_TOKEN"
    http.Send
    
    ' Kiểm tra response
    If http.Status = 200 Then
        Dim response As String
        response = http.responseText
        Debug.Print response
    Else
        MsgBox "Error: " & http.Status & " - " & http.statusText
    End If
End Sub</code></pre>
<h4>POST Request</h4>
<pre><code>Sub PostAPI()
    Dim http As Object
    Set http = CreateObject("MSXML2.XMLHTTP60")
    
    Dim jsonBody As String
    jsonBody = "{""name"":""Test"",""value"":100}"
    
    http.Open "POST", "https://api.example.com/submit", False
    http.setRequestHeader "Content-Type", "application/json"
    http.Send jsonBody
    
    Debug.Print http.Status & ": " & http.responseText
End Sub</code></pre>
<div class="tip">MSXML2.XMLHTTP60 không cần thêm reference! Dùng CreateObject để tạo late binding.</div>`
        },
        {
            title: "Parse JSON trong VBA",
            content: `<strong>Sử dụng VBA-JSON (thư viện mã nguồn mở):</strong>
<pre><code>' Import module JsonConverter.bas từ GitHub:
' https://github.com/VBA-tools/VBA-JSON

Sub ParseJSON()
    Dim json As String
    json = "{""employees"":[{""name"":""An"",""age"":25},{""name"":""Binh"",""age"":30}]}"
    
    Dim parsed As Object
    Set parsed = JsonConverter.ParseJson(json)
    
    ' Truy cập dữ liệu
    Dim employees As Object
    Set employees = parsed("employees")
    
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Result")
    Dim i As Long
    
    For i = 1 To employees.Count
        ws.Cells(i + 1, 1).Value = employees(i)("name")
        ws.Cells(i + 1, 2).Value = employees(i)("age")
    Next i
End Sub</code></pre>
<h4>Web Scraping cơ bản</h4>
<pre><code>Sub ScrapeWeb()
    Dim http As Object
    Set http = CreateObject("MSXML2.XMLHTTP60")
    
    http.Open "GET", "https://example.com/prices", False
    http.Send
    
    Dim html As Object
    Set html = CreateObject("HTMLFile")
    html.body.innerHTML = http.responseText
    
    ' Trích xuất dữ liệu từ HTML
    Dim tables As Object
    Set tables = html.getElementsByTagName("table")
    ' ... xử lý table ...
End Sub</code></pre>
<div class="warning">Lưu ý bản quyền và terms of service khi scrape website!</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Lấy tỷ giá từ API",
            content: `<ol>
<li>Gọi API tỷ giá (VD: exchangerate-api.com) bằng VBA.</li>
<li>Parse JSON response.</li>
<li>Hiển thị tỷ giá USD, EUR, JPY vào sheet Excel.</li>
<li>Thêm nút Refresh trên sheet để cập nhật.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Object nào dùng để gọi HTTP request trong VBA?",
            options: ["ADODB.Connection", "MSXML2.XMLHTTP60", "Outlook.Application", "CDO.Message"],
            correct: 1,
            explanation: "MSXML2.XMLHTTP60 (hoặc XMLHTTP) dùng để gửi HTTP request (GET, POST...)."
        },
        {
            question: "http.Status = 200 nghĩa là gì?",
            options: ["Lỗi server", "Request thành công (OK)", "Not Found", "Timeout"],
            correct: 1,
            explanation: "HTTP 200 = OK, request thành công. 404 = Not Found, 500 = Server Error."
        },
        {
            question: "VBA-JSON là gì?",
            options: ["Tính năng built-in", "Thư viện mã nguồn mở parse JSON", "Plugin Excel", "Add-in Microsoft"],
            correct: 1,
            explanation: "VBA-JSON là thư viện mã nguồn mở trên GitHub để parse/tạo JSON trong VBA."
        },
        {
            question: "Cách tạo JSON body cho POST request?",
            options: ["Dùng JSON.stringify", "Ghép chuỗi với dấu ngoặc kép kép", "Dùng XML", "Không gửi được JSON"],
            correct: 1,
            explanation: "Trong VBA, dùng chuỗi với dấu ngoặc kép kép: \"{\"\"key\"\":\"\"value\"\"}\"."
        },
        {
            question: "Late binding (CreateObject) có lợi ích gì?",
            options: ["Nhanh hơn", "Không cần thêm Reference", "Dễ debug hơn", "Hỗ trợ IntelliSense"],
            correct: 1,
            explanation: "Late binding không cần Tools → References, code chạy được trên mọi máy."
        }
    ]
};

