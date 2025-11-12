let fA = 0, fB = 1;
let sum = 0;

for (let i = 1; i <= 20; i++) {
    sum += fA;
    let next = fA + fB;
    fA = fB;
    fB = next;
}

alert("Tổng của 20 số Fibonacci đầu tiên là: " + sum);
