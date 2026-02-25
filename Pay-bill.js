document.addEventListener("DOMContentLoaded", function () {

    const payBtn = document.getElementById("paybill-btn");

    payBtn.addEventListener("click", function () {

        const customerId = document.getElementById("paybill-id").value;
        const amount = parseFloat(document.getElementById("paybill-amount").value);
        const pin = document.getElementById("paybill-pin").value;

        const balanceElement = document.getElementById("balance");
        let currentBalance = parseFloat(balanceElement.innerText);

        // Validation
        if (customerId.length < 6) {
            alert("Enter valid Customer ID");
            return;
        }

        if (isNaN(amount) || amount <= 0) {
            alert("Enter valid amount");
            return;
        }

        if (amount > currentBalance) {
            alert("Insufficient balance");
            return;
        }

        if (pin.length !== 4) {
            alert("Enter valid 4 digit pin");
            return;
        }

        // Deduct balance
        const newBalance = currentBalance - amount;
        balanceElement.innerText = newBalance;

        alert("Bill Paid Successfully ✅");

        // Clear Inputs
        document.getElementById("paybill-id").value = "";
        document.getElementById("paybill-amount").value = "";
        document.getElementById("paybill-pin").value = "";
    });

});