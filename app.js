/**
 * HỆ THỐNG MEDICORE - MODULE XỬ LÝ DỮ LIỆU ĐỘNG
 */
// Tập dữ liệu mô phỏng sự thay đổi liên tục (Dữ liệu động)
let patientData = [
    { id: "P001", name: "Nguyen Van A", status: "stable", age: 45, heartRate: 80 },
    { id: "P002", name: "Tran Thi B", status: "critical", age: 60, heartRate: 130 },
    { id: "P003", name: "Le Van C", status: "stable", age: 30, heartRate: 75 },
    { id: "P004", name: "Pham Thi D", status: "critical", age: 72, heartRate: 45 }
];

// YÊU CẦU 1: THUẬT TOÁN TÌM KIẾM (Search)
function findPatientById(dataArray, targetId) {
    // TODO: Dùng vòng lặp quét qua mảng. Nếu tìm thấy id trùng khớp, return object đó. Nếu hết mảng không có, return null.
}

// YÊU CẦU 2: THUẬT TOÁN LỌC (Filter)
function filterCriticalPatients(dataArray) {
    // TODO: Khởi tạo mảng rỗng. Dùng vòng lặp quét qua mảng. Nếu status === "critical", push vào mảng kết quả. Return mảng kết quả.
}

// YÊU CẦU 3: THUẬT TOÁN THỐNG KÊ (Aggregate)
function calculateHospitalStats(dataArray) {
    // TODO: Dùng vòng lặp để đếm số bệnh nhân critical và tính tổng heartRate. Trả về object chứa các con số thống kê.
}