function handleClickEvent() {
    // 1. grab values from HTML
    const amountDue = parseFloat(document.getElementById('amount-due').value);
    const amountReceived = parseFloat(document.getElementById('amount-received').value);

    // 2. calculate actual change
    let change = amountReceived - amountDue;

    // 3. give alert where not enough money is given
    if (change < 0) {
        document.getElementById('total-change').innerText = "Not enough money provided!";
        return;
    }

    // 4. separate dollars, make into a const so dollar amount doesn't change when we calculate coins
    const dollars = Math.floor(change);
    
    // 5. separate coins (convert remainder to cents), let this be a let so it can change between coins
    let cents = Math.round((change - dollars) * 100);

    // 6. calculate coin breakdown
    const quarters = Math.floor(cents / 25);
    cents %= 25;

    const dimes = Math.floor(cents / 10);
    cents %= 10;

    const nickels = Math.floor(cents / 5);
    cents %= 5;

    const pennies = cents;

    // 7. now show results in HTML
    // display dollars
    document.getElementById('dollars-output').innerText = dollars;

    // display coins
    document.getElementById('quarters-output').innerText = quarters;
    document.getElementById('dimes-output').innerText = dimes;
    document.getElementById('nickels-output').innerText = nickels;
    document.getElementById('pennies-output').innerText = pennies;

    // display Total Change string (matches your paragraph ID)
    document.getElementById('total-change').innerText = "$" + change.toFixed(2);
}
// BONUS: add error handling for invalid inputs (e.g., non-numeric values)
if (isNaN(amountDue) || isNaN(amountReceived)) {
    alert("Please enter valid numbers!");
    return;
}

// 8. attach the event to the correct Button ID from your HTML
document.getElementById('calculate-change').onclick = handleClickEvent;