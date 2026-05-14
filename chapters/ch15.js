const chapter15 = {
    id: 15,
    title: "VBA - Xử lý File & Workbook",
    theory: [
        {
            title: "Mở, đóng, lưu Workbook bằng VBA",
            content: `<pre><code>' Mở file
Dim wb As Workbook
Set wb = Workbooks.Open("C:\\Data\\BaoCao.xlsx")

' Mở file với dialog
Dim filePath As String
filePath = Application.GetOpenFilename("Excel Files,*.xlsx;*.xlsm")
If filePath <> "False" Then
    Set wb = Workbooks.Open(filePath)
End If

' Lưu file
wb.Save                          ' Lưu file hiện tại
wb.SaveAs "C:\\Output\\New.xlsx"  ' Lưu thành file mới
wb.SaveCopyAs "C:\\Backup\\BK.xlsx" ' Lưu bản copy

' Đóng file
wb.Close SaveChanges:=True   ' Đóng và lưu
wb.Close SaveChanges:=False  ' Đóng không lưu</code></pre>
<div class="tip">Dùng Application.GetOpenFilename để cho user chọn file thay vì hardcode đường dẫn!</div>`
        },
        {
            title: "Copy dữ liệu giữa các Workbook",
            content: `<pre><code>Sub CopyBetweenWorkbooks()
    Dim wbSource As Workbook, wbDest As Workbook
    Dim wsSource As Worksheet, wsDest As Worksheet
    
    ' Mở file nguồn
    Set wbSource = Workbooks.Open("C:\\Data\\Source.xlsx")
    Set wsSource = wbSource.Sheets("Data")
    
    ' File đích là file hiện tại
    Set wbDest = ThisWorkbook
    Set wsDest = wbDest.Sheets("Import")
    
    ' Tìm vùng dữ liệu nguồn
    Dim lastRow As Long
    lastRow = wsSource.Cells(wsSource.Rows.Count, 1).End(xlUp).Row
    
    ' Copy dữ liệu
    wsSource.Range("A1:E" & lastRow).Copy
    wsDest.Range("A1").PasteSpecial xlPasteValues
    Application.CutCopyMode = False
    
    ' Đóng file nguồn
    wbSource.Close SaveChanges:=False
    
    MsgBox "Import " & lastRow - 1 & " dòng thành công!"
End Sub</code></pre>
<div class="warning">Luôn dùng PasteSpecial xlPasteValues khi copy giữa workbook để tránh link lỗi!</div>`
        },
        {
            title: "Xử lý thư mục và FileSystemObject",
            content: `<pre><code>' Thêm reference: Tools → References → Microsoft Scripting Runtime

Sub ProcessFolder()
    Dim fso As New FileSystemObject
    Dim folder As Scripting.folder
    Dim file As Scripting.file
    
    Set folder = fso.GetFolder("C:\\Data\\Reports")
    
    For Each file In folder.Files
        If Right(file.Name, 5) = ".xlsx" Then
            Debug.Print file.Name & " - " & file.Size & " bytes"
            ' Xử lý từng file...
        End If
    Next file
End Sub

' Kiểm tra file/folder tồn tại
If Dir("C:\\Data\\file.xlsx") <> "" Then
    MsgBox "File tồn tại!"
End If

' Tạo thư mục
MkDir "C:\\Data\\NewFolder"</code></pre>
<h4>Hàm Dir() - Duyệt file đơn giản</h4>
<pre><code>Sub ListFiles()
    Dim fileName As String
    fileName = Dir("C:\\Data\\*.xlsx")
    
    Do While fileName <> ""
        Debug.Print fileName
        fileName = Dir()  ' File tiếp theo
    Loop
End Sub</code></pre>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Gộp nhiều file Excel bằng VBA",
            content: `<ol>
<li>Tạo 3 file Excel mẫu cùng cấu trúc trong 1 thư mục.</li>
<li>Viết VBA mở từng file, copy dữ liệu vào sheet Master.</li>
<li>Thêm cột "Nguồn" ghi tên file gốc.</li>
<li>Đóng các file nguồn sau khi copy xong.</li>
<li>Hiển thị MsgBox tổng kết số dòng đã import.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Application.GetOpenFilename dùng để làm gì?",
            options: ["Mở file tự động", "Hiển thị dialog chọn file", "Tạo file mới", "Đọc tên file"],
            correct: 1,
            explanation: "GetOpenFilename hiển thị hộp thoại Open File cho user chọn, trả về đường dẫn."
        },
        {
            question: "PasteSpecial xlPasteValues paste gì?",
            options: ["Cả format và giá trị", "Chỉ giá trị (không công thức)", "Chỉ format", "Chỉ công thức"],
            correct: 1,
            explanation: "xlPasteValues chỉ paste giá trị thuần, không paste công thức hay format."
        },
        {
            question: "Hàm Dir() trong VBA dùng để làm gì?",
            options: ["Tạo thư mục", "Tìm file theo pattern", "Xóa file", "Di chuyển file"],
            correct: 1,
            explanation: "Dir() tìm file theo pattern (VD: Dir(\"*.xlsx\")). Gọi Dir() tiếp tục để lấy file tiếp theo."
        },
        {
            question: "wb.Close SaveChanges:=False có nghĩa gì?",
            options: ["Đóng và lưu", "Đóng không lưu thay đổi", "Không đóng được", "Lưu rồi đóng"],
            correct: 1,
            explanation: "SaveChanges:=False đóng workbook mà không lưu các thay đổi đã thực hiện."
        },
        {
            question: "FileSystemObject cần thêm reference nào?",
            options: ["Microsoft Excel Object Library", "Microsoft Scripting Runtime", "Microsoft Office Library", "Microsoft DAO"],
            correct: 1,
            explanation: "Tools → References → Microsoft Scripting Runtime để sử dụng FileSystemObject."
        }
    ]
};

