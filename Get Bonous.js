document.addEventListener("DOMContentLoaded", function () {

    const bonusBtn = document.getElementById("bonus-btn");

    bonusBtn.addEventListener("click", function () {

        const number = document.getElementById("bonus-number").value;
        const amount = parseFloat(document.getElementById("bonus-amount").value);
        const pin = document.getElementById("bonus-pin").value;

        const balanceElement = document.getElementById("balance");
        let currentBalance = parseFloat(balanceElement.innerText);

        // Validation
        if (number.length < 11) {
            alert("Enter valid number");
            return;
        }

        if (isNaN(amount) || amount <= 0) {
            alert("Enter valid bonus amount");
            return;
        }

        if (pin.length !== 4) {
            alert("Enter valid 4 digit pin");
            return;
        }

        // Add bonus to balance
        const newBalance = currentBalance + amount;
        balanceElement.innerText = newBalance;

        alert("Bonus Added Successfully 🎉");

        // Clear inputs
        document.getElementById("bonus-number").value = "";
        document.getElementById("bonus-amount").value = "";
        document.getElementById("bonus-pin").value = "";

    });

});