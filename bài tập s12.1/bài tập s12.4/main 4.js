let x = parseInt(prompt("Nhập số thứ nhất:"));
let y = parseInt(prompt("Nhập số thứ hai:"));
let z = parseInt(prompt("Nhập số thứ ba:"));

let max = x;

if (y > max) {
    max = y;
}
if (z > max) {
    max = z;
}

alert(`Giá trị lớn nhất là: ${max}`);
