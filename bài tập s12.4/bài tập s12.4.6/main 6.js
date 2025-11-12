let count = 0;
let num = 1;
let sum = 0;

while (count < 30) {
    if (num % 7 === 0) {
        sum += num;
        count++;
    }
    num++;
}

alert("Tổng của 30 số chia hết cho 7 đầu tiên là: " + sum);
