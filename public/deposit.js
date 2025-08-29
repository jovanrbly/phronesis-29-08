async function proceedWithCurrency() {
    const selectedCurrency = document.querySelector('input[name="currency"]:checked').value;
    
    // Hide currency selector and show deposit form
    document.querySelector('.currency-selector').style.display = 'none';
    document.querySelector('#deposit').style.display = 'block';
    
    await setup(selectedCurrency);
}

async function setup(currency = 'USD') {
    const response = await fetch("http://localhost:8080/create-cashier", {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ currency: currency }),
    });
    const data = await response.json();

    const mountElement = document.querySelector("#deposit");
    const cashierToken = data.cashierToken;

    if (window.RebillyCashier) {
        window.RebillyCashier.renderDeposit({
            mountElement,
            cashierToken,
        });
    } else {
        console.error("RebillyCashier library not loaded");
    }
}

// Don't auto-run setup anymore - wait for user to select currency
