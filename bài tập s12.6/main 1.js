let name = "";
let age = 0;
let choice;

do {
    choice = parseInt(prompt(
        "===== MENU CHÍNH =====\n" +
        "1. Nhập tên của người dùng\n" +
        "2. Nhập tuổi của người dùng\n" +
        "3. In tên và tuổi của người dùng\n" +
        "4. In bảng cửu chương của một số\n" +
        "5. Kiểm tra số nhập vào là số chẵn hay lẻ\n" +
        "6. Tính tổng các số từ 1 đến N\n" +
        "7. In các số trong một dãy (người dùng nhập dãy số)\n" +
        "8. Kiểm tra số nhập vào có phải là số nguyên tố hay không\n" +
        "9. In chuỗi đảo ngược của một chuỗi mà người dùng nhập\n" +
        "10. Thoát khỏi chương trình\n" +
        "-----------------------\n" +
        "Nhập lựa chọn của bạn (1–10):"
    ));

    switch (choice) {
        case 1:
            ten = prompt("Nhập tên của bạn:");
            alert("Đã lưu tên: " + name);
            break;

        case 2:
            tuoi = parseInt(prompt("Nhập tuổi của bạn:"));
            alert("Đã lưu tuổi: " + age);
            break;

        case 3:
            if (name === "" || age === 0) {
                alert("Bạn cần nhập tên và tuổi trước!");
            } else {
                alert(`Tên: ${name}\nTuổi: ${age}`);
            }
            break;

        case 4:
            let n = parseInt(prompt("Nhập số để in bảng cửu chương:"));
            let table = `Bảng cửu chương của ${n}:\n`;
            for (let i = 1; i <= 10; i++) {
                table += `${n} x ${i} = ${n * i}\n`;
            }
            alert(table);
            break;

        case 5:
            let number = parseInt(prompt("Nhập một số bất kỳ:"));
            if (number % 2 === 0) {
                alert(`${number} là số chẵn.`);
            } else {
                alert(`${number} là số lẻ.`);
            }
            break;

        case 6:
            let N = parseInt(prompt("Nhập N:"));
            let total = 0;
            for (let i = 1; i <= N; i++) {
                total += i;
            }
            alert(`Tổng các số từ 1 đến ${N} là: ${total}`);
            break;

        case 7:
            let day = prompt("Nhập dãy số, cách nhau bởi dấu phẩy (vd: 1,2,3,4):");
            let arr = day.split(",");
            alert("Dãy bạn vừa nhập là: " + arr.join(" - "));
            break;

        case 8:
            let num = parseInt(prompt("Nhập một số để kiểm tra số nguyên tố:"));
            if (num < 2) {
                alert(num + " không phải là số nguyên tố.");
            } else {
                let isPrime = true;
                for (let i = 2; i <= Math.sqrt(num); i++) {
                    if (num % i === 0) {
                        isPrime = false;
                        break;
                    }
                }
                if (isPrime) {
                    alert(num + " là số nguyên tố.");
                } else {
                    alert(num + " không phải là số nguyên tố.");
                }
            }
            break;

        case 9:
            let str = prompt("Nhập một chuỗi bất kỳ:");
            let reversed = str.split("").reverse().join("");
            alert("Chuỗi đảo ngược là: " + reversed);
            break;

        case 10:
            alert("Cảm ơn bạn! Chương trình đã thoát.");
            break;

        default:
            alert("Lựa chọn không hợp lệ! Vui lòng nhập số từ 1 đến 10.");
    }
} while (choice !== 10);
