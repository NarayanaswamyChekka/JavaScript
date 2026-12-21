function calculateTip() {

    let bill = Number(document.getElementById("bill").value);

    let percentage = Number(document.getElementById("percentage").value);

    let error = document.getElementById("error");

    if (bill <= 0 || percentage < 0 ||
        document.getElementById("bill").value === "" ||
        document.getElementById("percentage").value === "") {

        error.innerHTML = "Please Enter a valid input";

        document.getElementById("tip").value = "";
        document.getElementById("total").value = "";

        return;
    }

    let tipAmount = (bill * percentage) / 100;

    let totalAmount = bill + tipAmount;

    document.getElementById("tip").value = tipAmount.toFixed(2);

    document.getElementById("total").value = totalAmount.toFixed(2);

    error.innerHTML = "";

}