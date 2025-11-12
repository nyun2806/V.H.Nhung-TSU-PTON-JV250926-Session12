let age = parseInt(prompt("Nhập một số nguyên để kiểm tra tuổi:"));

if (age > 0 && age < 120) {
    alert(`${age} là tuổi hợp lệ của một người.`);
} else {
    alert(`${age} không phải là tuổi hợp lệ của một người.`);
}
