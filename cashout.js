document.getElementById("cashout-btn").addEventListener("click", function () {

    const cashoutNumberInput = document.getElementById("cashout-number");
    const cashoutNumber = cashoutNumberInput.value;
   console.log("cashout number:", cashoutNumber);


const cashoutAmountInput = document.getElementById("cashout-amount");
const cashoutAmount = cashoutAmountInput.value;
console.log("cashout amount:", cashoutAmount);

const balanceElement = document.getElementById("balance");
const balance= balanceElement.innerText;
console.log("balance:", balance);
const newbalance=Number(balance) - Number(cashoutAmount);
console.log("new balance:", newbalance);

   if(
    newbalance < 0
   ){
    alert("Insufficient balance for cashout.");
    return;
   }    
   console.log("new balance:", newbalance);


const cashoutpinInput = document.getElementById("cashout-pin");
const cashoutPin = cashoutpinInput.value;
if(cashoutPin=="1234"){
    alert("Cashout successful! New balance: " + newbalance);
    balanceElement.innerText = newbalance;
}else{
    alert("Incorrect pin");
    return;
}
console.log("cashout pin:", cashoutPin);




  });
