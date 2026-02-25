// Transaction array
let transactions = [];

// Function to add a new transaction
function addTransaction(type, amount) {
  const date = new Date();
  const transaction = {
    type: type,
    amount: amount,
    date: date.toLocaleString()
  };

  transactions.push(transaction);
  renderTransactions();
}

// Function to render transaction history
function renderTransactions() {
  const historyContent = document.getElementById("history-content");
  if (!historyContent) {
    console.error("Element #history-content not found!");
    return;
  }
  
  historyContent.innerHTML = ""; // Clear previous

  if (transactions.length === 0) {
    historyContent.innerHTML = '<p class="text-neutral/50">No transactions yet.</p>';
    return;
  }

  transactions.slice().reverse().forEach(tx => {
    const card = document.createElement("div");
    card.className = "p-4 bg-base-100 shadow rounded-xl flex justify-between items-center";
    card.innerHTML = `
      <div>
        <p class="font-bold">${tx.type}</p>
        <p class="text-sm text-neutral/50">${tx.date}</p>
      </div>
      <div class="font-bold"><i class="fa-solid fa-bangladeshi-taka-sign"></i> ${tx.amount}</div>
    `;
    historyContent.appendChild(card);
  });
}

// Hook into buttons after DOM loads
document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM loaded, attaching event listeners...");

  // Helper function for all buttons
  function attachButton(id, amountId, type) {
    const btn = document.getElementById(id);
    const amountInput = document.getElementById(amountId);
    
    if (!btn) {
      console.error(`Button #${id} not found!`);
      return;
    }
    if (!amountInput) {
      console.error(`Input #${amountId} not found!`);
      return;
    }

    btn.addEventListener("click", function() {
      const amountStr = amountInput.value.trim();
      const amount = parseFloat(amountStr);
      
      if (!amountStr || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount > 0");
        return;
      }
      
      addTransaction(type, amount);
      amountInput.value = ""; // Clear input
      console.log(`Added ${type}: ${amount}`);
    });
  }

  // Attach all buttons
  attachButton("add-money-btn", "add-money-amount", "Add Money");
  attachButton("cashout-btn", "cashout-amount", "Cash Out");
  attachButton("send-btn", "send-amount", "Send Money");
  attachButton("paybill-btn", "paybill-amount", "Pay Bill");
  attachButton("bonus-btn", "bonus-amount", "Get Bonus");
});
