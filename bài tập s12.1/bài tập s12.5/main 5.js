let testScore = parseFloat(prompt("Nhập điểm bài kiểm tra:"));
let midtermScore = parseFloat(prompt("Nhập điểm thi giữa kỳ:"));
let finalScore = parseFloat(prompt("Nhập điểm thi cuối kỳ:"));

let average = (testScore + midtermScore * 2 + finalScore * 3) / 6;
let grade = "";

if (average >= 9) {
    grade = "Xuất Sắc";
} else if (average >= 8) {
    grade = "Giỏi";
} else if (average>= 6.5) {
    grade = "Khá";
} else if (average >= 5) {
    grade = "Trung Bình";
} else {
    grade = "Yếu";
}

alert(`Điểm trung bình: ${average.toFixed(2)}.
Xếp loại: ${grade}`);
