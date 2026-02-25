document.addEventListener("DOMContentLoaded", function () {

    const addMoneyBtn = document.getElementById("add-money-btn");

    addMoneyBtn.addEventListener("click", function () {

        // Get values
        const bank = document.getElementById("bank-select").value;
        const accountNumber = document.getElementById("add-money-number").value;
        const amount = parseFloat(document.getElementById("add-money-amount").value);
        const pin = document.getElementById("add-money-pin").value;

        // Get current balance
        const balanceElement = document.getElementById("balance");
        let currentBalance = parseFloat(balanceElement.innerText);

        // Validation
        if (bank === "Select A bank") {
            alert("Please select a bank");
            return;
        }

        if (accountNumber.length < 11) {
            alert("Enter valid account number");
            return;
        }

        if (isNaN(amount) || amount <= 0) {
            alert("Enter valid amount");
            return;
        }

        if (pin.length !== 4) {
            alert("Enter 4 digit pin");
            return;
        }

        // Add money
        const newBalance = currentBalance + amount;
        balanceElement.innerText = newBalance;

        alert("Money Added Successfully ✅");

        // Clear fields
        document.getElementById("add-money-number").value = "";
        document.getElementById("add-money-amount").value = "";
        document.getElementById("add-money-pin").value = "";
        document.getElementById("bank-select").selectedIndex = 0;
    });

});