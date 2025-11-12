let n = parseInt(prompt("Nhập một số nguyên bất kỳ:"));

if (n > 0) {
    alert(`${n} là số lớn hơn 0`);
} else if (n < 0) {
    alert(`${n} là số nhỏ hơn 0`);
} else {
    alert("Số vừa nhập là 0");
}
