document.addEventListener("DOMContentLoaded", function () {

    const sendBtn = document.getElementById("send-btn");

    sendBtn.addEventListener("click", function () {

        // Get input values
        const receiverNumber =
            document.getElementById("send-number").value;

        const amount = parseFloat(
            document.getElementById("send-amount").value
        );

        const pin =
            document.getElementById("send-pin").value;

        // Get current balance
        const balanceElement =
            document.getElementById("balance");

        let currentBalance =
            parseFloat(balanceElement.innerText);

        // ===== VALIDATION =====

        if (receiverNumber.length < 11) {
            alert("Enter valid receiver number");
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
            alert("Enter valid 4 digit PIN");
            return;
        }

        // ===== SEND MONEY =====

        const newBalance = currentBalance - amount;
        balanceElement.innerText = newBalance;

        alert("Money Sent Successfully ✅");

        // Clear fields
        document.getElementById("send-number").value = "";
        document.getElementById("send-amount").value = "";
        document.getElementById("send-pin").value = "";
    });

});