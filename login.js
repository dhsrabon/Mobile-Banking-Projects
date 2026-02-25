console.log("Login script loaded successfully");
document.getElementById("login-btn").addEventListener("click", function() {
    console.log("Login button clicked");

    // get the mobile number inout 
    const numberInput = document.getElementById("input-number");
        const contactNumber = numberInput.value;
        console.log("contactNumber: ", contactNumber);
    // get pin input
    const inputpin = document.getElementById("input-pin");
    const pin = inputpin.value;
    console.log(pin);
    if (contactNumber === "11111111111" && pin === "1234") {
        alert("Login successful");
        window.location.assign("Home page.html");
    } else{
        alert("Invalid Mobile Number or PIN");
        return;
    }
    






















});