let temperature = parseInt(prompt("Nhập nhiệt độ hiện tại:"));

if (temperature > 100) {
    alert("Nhiệt độ quá cao, vui lòng giảm nhiệt độ!");
} else if (temperature < 20) {
    alert("Nhiệt độ quá thấp, vui lòng tăng nhiệt độ!");
} else {
    alert("Nhiệt độ bình thường.");
}
