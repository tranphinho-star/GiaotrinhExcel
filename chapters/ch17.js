const chapter17 = {
    id: 17,
    title: "VBA - Gửi Email qua Outlook/CDO",
    theory: [
        {
            title: "Gửi Email qua Outlook",
            content: `<strong>Sử dụng Outlook Object Model để gửi email:</strong>
<pre><code>' Reference: Microsoft Outlook xx.0 Object Library

Sub SendOutlookEmail()
    Dim olApp As Outlook.Application
    Dim olMail As Outlook.MailItem
    
    Set olApp = New Outlook.Application
    Set olMail = olApp.CreateItem(olMailItem)
    
    With olMail
        .To = "nguyen.van.a@company.com"
        .CC = "manager@company.com"
        .Subject = "Báo cáo doanh thu tháng " & Format(Date, "mm/yyyy")
        .HTMLBody = "<h2>Báo cáo doanh thu</h2>" & _
                    "<p>Kính gửi Anh/Chị,</p>" & _
                    "<p>Đính kèm báo cáo doanh thu tháng này.</p>"
        .Attachments.Add ThisWorkbook.FullName
        .Display  ' Hiển thị trước khi gửi
        ' .Send   ' Gửi trực tiếp (uncomment khi chắc chắn)
    End With
    
    Set olMail = Nothing
    Set olApp = Nothing
End Sub</code></pre>
<div class="tip">Dùng .Display để xem email trước. Chỉ dùng .Send khi đã test kỹ!</div>`
        },
        {
            title: "Gửi Email hàng loạt",
            content: `<pre><code>Sub SendBulkEmails()
    Dim olApp As Outlook.Application
    Dim olMail As Outlook.MailItem
    Dim ws As Worksheet
    Dim lastRow As Long, i As Long
    
    Set olApp = New Outlook.Application
    Set ws = ThisWorkbook.Sheets("DanhSach")
    lastRow = ws.Cells(ws.Rows.Count, 1).End(xlUp).Row
    
    For i = 2 To lastRow
        Dim email As String, name As String
        email = ws.Cells(i, 2).Value  ' Cột B: Email
        name = ws.Cells(i, 1).Value   ' Cột A: Tên
        
        If email <> "" Then
            Set olMail = olApp.CreateItem(olMailItem)
            With olMail
                .To = email
                .Subject = "Thông báo cho " & name
                .HTMLBody = "<p>Xin chào <b>" & name & "</b>,</p>" & _
                            "<p>Nội dung thông báo...</p>"
                .Send
            End With
            
            ' Đánh dấu đã gửi
            ws.Cells(i, 3).Value = "Đã gửi"
            ws.Cells(i, 4).Value = Now
        End If
    Next i
    
    MsgBox "Đã gửi " & lastRow - 1 & " email!"
End Sub</code></pre>
<div class="warning">Gửi email hàng loạt cần cẩn thận! Test với .Display trước, kiểm tra nội dung rồi mới chuyển sang .Send.</div>`
        },
        {
            title: "Gửi Email bằng CDO (không cần Outlook)",
            content: `<pre><code>Sub SendEmailCDO()
    Dim mail As Object
    Set mail = CreateObject("CDO.Message")
    
    ' Cấu hình SMTP
    With mail.Configuration.Fields
        .Item("http://schemas.microsoft.com/cdo/configuration/sendusing") = 2
        .Item("http://schemas.microsoft.com/cdo/configuration/smtpserver") = "smtp.gmail.com"
        .Item("http://schemas.microsoft.com/cdo/configuration/smtpserverport") = 465
        .Item("http://schemas.microsoft.com/cdo/configuration/smtpusessl") = True
        .Item("http://schemas.microsoft.com/cdo/configuration/smtpauthenticate") = 1
        .Item("http://schemas.microsoft.com/cdo/configuration/sendusername") = "your@gmail.com"
        .Item("http://schemas.microsoft.com/cdo/configuration/sendpassword") = "app_password"
        .Update
    End With
    
    With mail
        .From = "your@gmail.com"
        .To = "recipient@company.com"
        .Subject = "Test CDO Email"
        .HTMLBody = "<h1>Hello from VBA!</h1>"
        .AddAttachment "C:\\Reports\\report.pdf"
        .Send
    End With
    
    MsgBox "Email sent!"
End Sub</code></pre>
<div class="tip">CDO không cần cài Outlook! Phù hợp cho server hoặc máy không có Outlook.</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Hệ thống gửi báo cáo tự động",
            content: `<ol>
<li>Tạo bảng nhân viên: Tên, Email, Phòng ban.</li>
<li>Viết VBA tạo email báo cáo với bảng HTML đẹp.</li>
<li>Đính kèm file Excel hiện tại.</li>
<li>Gửi cho tất cả nhân viên trong danh sách.</li>
<li>Ghi log đã gửi (thời gian, trạng thái) vào sheet Log.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Phương thức nào gửi email trực tiếp (không hiển thị trước)?",
            options: [".Display", ".Send", ".Show", ".Execute"],
            correct: 1,
            explanation: ".Send gửi ngay. .Display hiển thị email để xem trước rồi gửi thủ công."
        },
        {
            question: "CDO khác Outlook Object Model ở điểm nào?",
            options: ["CDO nhanh hơn", "CDO không cần cài Outlook", "CDO miễn phí", "CDO hỗ trợ HTML"],
            correct: 1,
            explanation: "CDO (Collaboration Data Objects) gửi email qua SMTP trực tiếp, không cần Outlook."
        },
        {
            question: "Khi gửi email hàng loạt, nên test bằng cách nào trước?",
            options: ["Gửi luôn (.Send)", "Dùng .Display để xem trước", "Gửi cho sếp trước", "Không cần test"],
            correct: 1,
            explanation: "Luôn dùng .Display trước để kiểm tra nội dung, người nhận. Sau đó mới chuyển sang .Send."
        },
        {
            question: ".Attachments.Add dùng để làm gì?",
            options: ["Thêm CC", "Đính kèm file vào email", "Thêm chữ ký", "Thêm hình ảnh"],
            correct: 1,
            explanation: ".Attachments.Add đính kèm file (Excel, PDF, hình ảnh...) vào email."
        },
        {
            question: "Gmail yêu cầu gì để gửi email qua CDO/SMTP?",
            options: ["Mật khẩu thường", "App Password (mật khẩu ứng dụng)", "API Key", "OAuth token"],
            correct: 1,
            explanation: "Gmail yêu cầu App Password (2-Step Verification) để cho phép ứng dụng bên thứ 3 gửi email."
        }
    ]
};

