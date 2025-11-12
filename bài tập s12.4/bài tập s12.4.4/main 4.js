let a = 0, b = 1;
let fib = 0;

while (true) {
    fib = a + b;
    a = b;
    b = fib;
    if (fib % 5 === 0 && fib !== 0) {
        alert("Số đầu tiên trong dãy Fibonacci chia hết cho 5 là: " + fib);
        break;
    }
}
