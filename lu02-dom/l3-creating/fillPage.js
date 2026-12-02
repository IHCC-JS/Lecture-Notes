// Find All Rows in the Table
const rows = document.querySelectorAll('#pay-table tbody tr');
console.log(rows);

let totalPay = 0;

// Loop through each row
for (const row of rows) {
    let hourlyRate = 0;
    let regularHours = 0;
    let holidayHours = 0;

    // Get data from from row DOM
    hourlyRate = row.querySelector('.hourly-rate').textContent;
    regularHours = +row.querySelector('.regular-hours').textContent;
    holidayHours = +row.querySelector('.holiday-hours').textContent;
    console.log(
        'Hourly Rate: ' + hourlyRate,
        '\nRegular Hours: ' + regularHours,
        '\nHoliday Hours: ' + holidayHours,
    );

    // Calculate
    const regularPay = hourlyRate * regularHours;
    const holidayPay = hourlyRate * 2 * holidayHours;
    const weeklyPay = regularPay + holidayPay;
    console.log('Weekly Pay: ' + weeklyPay);

    // Output to the DOM
    const payCell = document.createElement('td');
    payCell.textContent = '$' + weeklyPay;
    row.appendChild(payCell);

    // Totals
    totalPay = totalPay + weeklyPay;
}

// Grand Total Output to the DOM
document.querySelector('#total-pay').textContent = '$' + totalPay;
