let f1 = 0, f2 = 1;
let result = "Dãy Fibonacci: ";

for (let i = 1; i <= 20; i++) {
    result += f1 + " ";
    let next = f1 + f2;
    f1 = f2;
    f2 = next;
}

alert(result);
