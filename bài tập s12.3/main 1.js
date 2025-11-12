let count = 0;
let result = "";

for (let n = 2; count < 20; n++) {
    let isPrime = true;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        result += n + " ";
        count++;
    }
}

alert("20 số nguyên tố đầu tiên là:\n" + result);
