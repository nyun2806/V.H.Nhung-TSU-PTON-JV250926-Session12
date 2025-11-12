let a = parseInt(prompt("Nhập a:"));
let b = parseInt(prompt("Nhập b:"));

if (a === 0) {
    if (b === 0) {
        alert("Phương trình có vô số nghiệm");
    } else {
        alert("Phương trình vô nghiệm");
    }
} else {
    let x = -b / a;
    alert(`Nghiệm của phương trình là x = ${x}`);
}
