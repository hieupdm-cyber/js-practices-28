/**
 * HỆ THỐNG MEDICORE - MODULE XỬ LÝ DỮ LIỆU ĐỘNG
 */
// Tập dữ liệu mô phỏng sự thay đổi liên tục (Dữ liệu động)
let patientData = [
    { id: "P001", name: "Nguyen Van A", status: "stable", age: 45, heartRate: 80 },
    { id: "P002", name: "Tran Thi B", status: "critical", age: 60, heartRate: 130 },
    { id: "P003", name: "Le Van C", status: "stable", age: 30, heartRate: 75 },
    { id: "P004", name: "Pham Thi D", status: "critical", age: 72, heartRate: 45 },
    { id: "P005", name: "Hoang Van E", status: "warning", age: 55, heartRate: 105 },
    { id: "P006", name: "Do Thi F", status: "stable", age: 28, heartRate: 68 },
    { id: "P007", name: "Bui Van G", status: "warning", age: 65, heartRate: null },
    { id: "P008", name: "Vu Thi H", status: "stable", age: 42, heartRate: 82 },
    { id: "P009", name: "Dang Van I", status: "critical", age: 80, heartRate: 145 },
    { id: "P010", name: "Ngo Thi K", status: "stable", age: 35, heartRate: 76 },

    { id: "P011", name: "Duong Van L", status: "warning", age: 50, heartRate: 110 },
    { id: "P012", name: "Ly Thi M", status: "stable", age: 25, heartRate: null },
    { id: "P013", name: "Mai Van N", status: "critical", age: 70, heartRate: 40 },
    { id: "P014", name: "Trinh Thi O", status: "stable", age: 33, heartRate: 72 },
    { id: "P015", name: "Dinh Van P", status: "warning", age: 58, heartRate: 115 },
    { id: "P016", name: "Cao Thi Q", status: "stable", age: 48, heartRate: 88 },
    { id: "P017", name: "Ho Van R", status: "critical", age: 75, heartRate: null },
    { id: "P018", name: "Phan Thi S", status: "stable", age: 29, heartRate: 70 },
    { id: "P019", name: "Ta Van T", status: "warning", age: 62, heartRate: 100 },
    { id: "P020", name: "Lam Thi U", status: "stable", age: 38, heartRate: 78 },

    { id: "P021", name: "Nguyen Van V", status: "critical", age: 68, heartRate: 150 },
    { id: "P022", name: "Tran Thi W", status: "stable", age: 31, heartRate: 74 },
    { id: "P023", name: "Le Van X", status: "warning", age: 54, heartRate: null },
    { id: "P024", name: "Pham Thi Y", status: "stable", age: 40, heartRate: 85 },
    { id: "P025", name: "Hoang Van Z", status: "critical", age: 82, heartRate: 38 },
    { id: "P026", name: "Do Thi AA", status: "stable", age: 27, heartRate: 65 },
    { id: "P027", name: "Bui Van AB", status: "warning", age: 59, heartRate: 108 },
    { id: "P028", name: "Vu Thi AC", status: "stable", age: 44, heartRate: 90 },
    { id: "P029", name: "Dang Van AD", status: "critical", age: 77, heartRate: null },
    { id: "P030", name: "Ngo Thi AE", status: "stable", age: 36, heartRate: 73 },

    { id: "P031", name: "Duong Van AF", status: "warning", age: 63, heartRate: 120 },
    { id: "P032", name: "Ly Thi AG", status: "stable", age: 26, heartRate: 67 },
    { id: "P033", name: "Mai Van AH", status: "critical", age: 71, heartRate: 155 },
    { id: "P034", name: "Trinh Thi AI", status: "stable", age: 39, heartRate: null },
    { id: "P035", name: "Dinh Van AJ", status: "warning", age: 57, heartRate: 102 },
    { id: "P036", name: "Cao Thi AK", status: "stable", age: 32, heartRate: 79 },
    { id: "P037", name: "Ho Van AL", status: "critical", age: 85, heartRate: 42 },
    { id: "P038", name: "Phan Thi AM", status: "stable", age: 46, heartRate: 84 },
    { id: "P039", name: "Ta Van AN", status: "warning", age: 61, heartRate: null },
    { id: "P040", name: "Lam Thi AO", status: "stable", age: 34, heartRate: 71 },

    { id: "P041", name: "Nguyen Van AP", status: "critical", age: 73, heartRate: 140 },
    { id: "P042", name: "Tran Thi AQ", status: "stable", age: 41, heartRate: 86 },
    { id: "P043", name: "Le Van AR", status: "warning", age: 56, heartRate: 112 },
    { id: "P044", name: "Pham Thi AS", status: "stable", age: 29, heartRate: 69 },
    { id: "P045", name: "Hoang Van AT", status: "critical", age: 79, heartRate: null },
    { id: "P046", name: "Do Thi AU", status: "stable", age: 37, heartRate: 77 },
    { id: "P047", name: "Bui Van AV", status: "warning", age: 64, heartRate: 118 },
    { id: "P048", name: "Vu Thi AW", status: "stable", age: 43, heartRate: 81 },
    { id: "P049", name: "Dang Van AX", status: "critical", age: 69, heartRate: 160 },
    { id: "P050", name: "Ngo Thi AY", status: "stable", age: 52, heartRate: null }
];

const searchForm = document.getElementById("searchForm")
searchForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const targetId = document.getElementById("search").value;
    const searchResult = document.getElementById("searchResult");
    const foundPatient = findPatientById(patientData, targetId);
    foundPatient ? searchResult.textContent = `ID: ${foundPatient.id} - Tên: ${foundPatient.name} - Trạng thái: ${foundPatient.status} - Tuổi: ${foundPatient.age}` : `Không tìm thấy bệnh nhân`;
})
// YÊU CẦU 1: THUẬT TOÁN TÌM KIẾM (Search)
function findPatientById(dataArray, targetId) {
    // TODO: Dùng vòng lặp quét qua mảng. Nếu tìm thấy id trùng khớp, return object đó. Nếu hết mảng không có, return null.
    for (let i = 0; i < dataArray.length; i++) {
        if (targetId.toUpperCase().trim() === dataArray[i].id) {
            return dataArray[i];
        }
    }
    return null;
}

// YÊU CẦU 2: THUẬT TOÁN LỌC (Filter)
const list = document.getElementById("criticalPatientList");
const filtered = filterCriticalPatients(patientData);

list.innerHTML = "";

filtered.forEach(patient => {
  const li = document.createElement("li");
  li.textContent = `ID: ${patient.id} - Tên: ${patient.name} - Tuổi: ${patient.age}`;
  list.appendChild(li);
});

function filterCriticalPatients(dataArray) {
    // TODO: Khởi tạo mảng rỗng. Dùng vòng lặp quét qua mảng. Nếu status === "critical", push vào mảng kết quả. Return mảng kết quả.

    // Not using loops
    // let filteredList = dataArray.filter(data => data.status === "critical");
    // return filteredList;

    let result = [];
        for (let i = 0; i < dataArray.length; i++) {
            if (dataArray[i].status === "critical") {
            result.push(dataArray[i]);
            }
        }
    return result;
}

// YÊU CẦU 3: THUẬT TOÁN THỐNG KÊ (Aggregate)
const calculatedStats = calculateHospitalStats(patientData);
const stats = document.getElementById("stats");

stats.innerHTML = `
    <tr>
    <td>${calculatedStats.criticalCount}</td>
    <td>${calculatedStats.totalHeartRate}</td>
    </tr>
`


function calculateHospitalStats(dataArray) {
    // TODO: Dùng vòng lặp để đếm số bệnh nhân critical và tính tổng heartRate. Trả về object chứa các con số thống kê.
    let criticalCount = 0;
    let totalHeartRate = 0;

    for (let i = 0; i < dataArray.length; i++) {
        if (dataArray[i].status === "critical") {
            criticalCount++;
        }
        if (dataArray[i].heartRate > 0 && dataArray[i].heartRate !== null) {
            totalHeartRate = totalHeartRate + dataArray[i].heartRate;
        }
    }
    return {criticalCount, totalHeartRate};
}