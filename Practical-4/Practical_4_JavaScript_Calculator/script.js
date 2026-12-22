function calculate(operation) {
    const first = document.getElementById("num1").value;
    const second = document.getElementById("num2").value;

    if (first === "" || second === "") {
        document.getElementById("result").textContent = "Please enter both numbers.";
        return;
    }

    const a = Number(first);
    const b = Number(second);
    let answer;

    if (operation === "+") {
        answer = a + b;
    } else if (operation === "-") {
        answer = a - b;
    } else if (operation === "*") {
        answer = a * b;
    } else if (operation === "/") {
        if (b === 0) {
            document.getElementById("result").textContent = "Cannot divide by zero.";
            return;
        }
        answer = a / b;
    }

    document.getElementById("result").textContent = "Result: " + answer;
}
