const chapter14 = {
    id: 14,
    title: "VBA - UserForm & Giao diện người dùng",
    theory: [
        {
            title: "UserForm là gì?",
            content: `<strong>UserForm là giao diện nhập liệu tùy chỉnh trong VBA</strong>, giúp tạo form đẹp và dễ sử dụng.
<h4>Các điều khiển (Controls) cơ bản</h4>
<table>
<tr><th>Control</th><th>Mô tả</th><th>Thuộc tính quan trọng</th></tr>
<tr><td><strong>Label</strong></td><td>Nhãn text</td><td>Caption</td></tr>
<tr><td><strong>TextBox</strong></td><td>Ô nhập liệu</td><td>Text, Value</td></tr>
<tr><td><strong>ComboBox</strong></td><td>Dropdown chọn</td><td>List, Value, RowSource</td></tr>
<tr><td><strong>ListBox</strong></td><td>Danh sách chọn</td><td>List, Selected, MultiSelect</td></tr>
<tr><td><strong>CommandButton</strong></td><td>Nút bấm</td><td>Caption, Click event</td></tr>
<tr><td><strong>CheckBox</strong></td><td>Ô tick</td><td>Value (True/False)</td></tr>
<tr><td><strong>OptionButton</strong></td><td>Radio button</td><td>Value (True/False)</td></tr>
<tr><td><strong>Frame</strong></td><td>Nhóm controls</td><td>Caption</td></tr>
</table>
<h4>Tạo UserForm</h4>
<ol>
<li>VBA Editor → <code>Insert → UserForm</code></li>
<li>Kéo thả controls từ Toolbox vào form</li>
<li>Double-click control để viết event code</li>
<li>Hiển thị form: <code>UserForm1.Show</code></li>
</ol>
<div class="tip">Dùng F5 trong VBA Editor để test UserForm nhanh.</div>`
        },
        {
            title: "Lập trình UserForm",
            content: `<h4>Code UserForm nhập nhân viên</h4>
<pre><code>' === UserForm code ===

' Nút Lưu
Private Sub btnSave_Click()
    ' Kiểm tra dữ liệu
    If txtName.Text = "" Then
        MsgBox "Vui lòng nhập họ tên!", vbExclamation
        txtName.SetFocus
        Exit Sub
    End If
    
    ' Tìm dòng trống cuối cùng
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("NhanVien")
    Dim lastRow As Long
    lastRow = ws.Cells(ws.Rows.Count, 1).End(xlUp).Row + 1
    
    ' Ghi dữ liệu
    ws.Cells(lastRow, 1).Value = lastRow - 1  ' STT
    ws.Cells(lastRow, 2).Value = txtName.Text
    ws.Cells(lastRow, 3).Value = cboPhongBan.Value
    ws.Cells(lastRow, 4).Value = CDbl(txtLuong.Text)
    ws.Cells(lastRow, 5).Value = Date
    
    MsgBox "Đã lưu thành công!", vbInformation
    
    ' Reset form
    Call ResetForm
End Sub

' Reset các field
Private Sub ResetForm()
    txtName.Text = ""
    cboPhongBan.Value = ""
    txtLuong.Text = ""
    txtName.SetFocus
End Sub

' Nút Đóng
Private Sub btnClose_Click()
    Unload Me
End Sub

' Load form: điền danh sách phòng ban
Private Sub UserForm_Initialize()
    cboPhongBan.AddItem "IT"
    cboPhongBan.AddItem "HR"
    cboPhongBan.AddItem "Sales"
    cboPhongBan.AddItem "Accounting"
End Sub</code></pre>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Form nhập đơn hàng",
            content: `<ol>
<li>Tạo UserForm với: TextBox Mã KH, ComboBox Sản phẩm, TextBox Số lượng, Label Đơn giá (tự tra).</li>
<li>ComboBox load danh sách sản phẩm từ sheet "DanhMuc".</li>
<li>Khi chọn sản phẩm, tự động hiển thị đơn giá (dùng VLOOKUP trong VBA).</li>
<li>Nút Lưu ghi dữ liệu vào sheet "DonHang".</li>
<li>Nút Reset xóa trắng form.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Cách tạo UserForm trong VBA Editor?",
            options: ["File → New Form", "Insert → UserForm", "View → Form", "Tools → UserForm"],
            correct: 1,
            explanation: "Trong VBA Editor: Insert → UserForm để tạo form mới."
        },
        {
            question: "ComboBox khác ListBox ở điểm nào?",
            options: ["ComboBox cho phép gõ text, ListBox chỉ cho chọn", "ComboBox chỉ 1 lựa chọn", "Không khác nhau", "ListBox đẹp hơn"],
            correct: 0,
            explanation: "ComboBox = dropdown + có thể gõ text. ListBox = danh sách cuộn chỉ cho chọn."
        },
        {
            question: "Event nào chạy khi form mở lần đầu?",
            options: ["Form_Load", "UserForm_Initialize", "Form_Open", "UserForm_Activate"],
            correct: 1,
            explanation: "UserForm_Initialize chạy khi form được load lần đầu tiên."
        },
        {
            question: "Unload Me trong VBA làm gì?",
            options: ["Lưu form", "Đóng và giải phóng form", "Ẩn form", "Reset form"],
            correct: 1,
            explanation: "Unload Me đóng form và giải phóng bộ nhớ. Me.Hide chỉ ẩn, không giải phóng."
        },
        {
            question: "Để nút Lưu hoạt động, viết code ở event nào?",
            options: ["btnSave_Change", "btnSave_Click", "btnSave_Enter", "btnSave_MouseDown"],
            correct: 1,
            explanation: "Event Click xảy ra khi người dùng nhấn nút CommandButton."
        }
    ]
};

