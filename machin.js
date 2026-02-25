// Get value from input
function getvalueFromInput(id) {
    const input = document.getElementById(id);
    return input.value;
}

// Get current balance
function getbalance() {
    const balanceElement = document.getElementById("balance");
    return Number(balanceElement.innerText);
}

// Set new balance
function setBalance(value) {
    const balanceElement = document.getElementById("balance");
    balanceElement.innerText = value;
}

// Show only the clicked section
function showonly(id) {
    const sections = ["add-money","cashout","send-money","get-bonus","pay-bill","history"];
    sections.forEach(sec => document.getElementById(sec).classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}