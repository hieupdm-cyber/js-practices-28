# Câu hỏi: Giải thuật tìm kiếm của em sẽ mất bao nhiêu bước lặp nếu ID bệnh nhân cần tìm nằm ở cuối cùng của mảng 10.000 phần tử? Có cách nào tối ưu hơn nếu mảng đã được sắp xếp không?

Trả lời:
- Nếu ID nằm ở cuối mảng 10.000 phần tử, thuật toán cần thực hiện tối đa 10.000 lần lặp để tìm thấy bệnh nhân.
- Em đang sử dụng Linear Search (tìm kiếm tuyến tính), có độ phức tạp thời gian là \(O(n)\).
- Nếu mảng đã được sắp xếp theo ID, em có thể sử dụng Binary Search (tìm kiếm nhị phân), chia đôi phạm vi tìm kiếm sau mỗi lần kiểm tra, giúp giảm độ phức tạp xuống \(O(\log n)\).

# Câu hỏi: Tại sao trong hàm Filter, em phải khởi tạo mảng rỗng [] ở ngoài vòng lặp? Nếu đặt khai báo mảng đó ở bên trong vòng lặp thì chuyện gì sẽ xảy ra sau mỗi vòng lặp?

Trả lời:

Em khởi tạo result = [] ở ngoài vòng lặp để lưu trữ tất cả bệnh nhân có trạng thái critical trong quá trình duyệt mảng.

Nếu đặt bên trong vòng lặp, mảng sẽ được khởi tạo lại sau mỗi lần lặp, khiến dữ liệu đã lọc ở những lần trước bị mất. Khi kết thúc vòng lặp, em sẽ không thu thập được đầy đủ kết quả.

# Câu hỏi: Em xử lý như thế nào trong giải thuật Thống kê nếu gặp một phần tử bệnh nhân bị thiếu dữ liệu heartRate?

Trả lời:

Em sử dụng điều kiện:
if (dataArray[i].heartRate > 0 && dataArray[i].heartRate !== null) {
    totalHeartRate = totalHeartRate + dataArray[i].heartRate;
}


Em sử dụng toán tử && để đảm bảo heartRate vừa lớn hơn 0, vừa khác null thì mới được cộng vào tổng. Nếu dữ liệu bị thiếu (null), chương trình sẽ bỏ qua bệnh nhân đó để tránh ảnh hưởng đến kết quả thống kê.

Lưu ý kỹ thuật nhỏ trong code của em
Có hai điểm nên cải thiện:

1. Xử lý trường hợp không tìm thấy bệnh nhân

Trong Search, nhánh false của toán tử ba ngôi hiện tại không cập nhật searchResult.

Sửa thành:
foundPatient
    ? searchResult.textContent = `ID: ${foundPatient.id} - Tên: ${foundPatient.name}`
    : searchResult.textContent = "Không tìm thấy bệnh nhân";


2. Kiểm tra dữ liệu heartRate chặt chẽ hơn

Điều kiện hiện tại chưa xử lý được undefined, chuỗi "unknown" hoặc NaN.

Có thể cải thiện thành:
if (Number.isFinite(dataArray[i].heartRate)) {
    totalHeartRate += dataArray[i].heartRate;
}


Number.isFinite() chỉ chấp nhận giá trị số hữu hạn, do đó sẽ loại bỏ null, undefined, NaN và chuỗi không hợp lệ.