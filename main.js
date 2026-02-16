// ====================================================
//  SIMPLE ZAMBIA PAYE CALCULATOR – FOR ASSIGNMENT
//  Tax brackets (monthly):
//  - First 5,100  → 0%
//  - Next 2,000   → 20%   (5,101 – 7,100)
//  - Next 2,100   → 30%   (7,101 – 9,200)
//  - Above 9,200  → 37%
//
//  Deductions:
//  - NAPSA = 5% of Gross Pay
//  - NHI   = 1% of Gross Pay
//  - Taxable Income = Gross – (NAPSA + NHI)
// ====================================================

// ---------- 1. Wait for the page to load, then attach the button ----------
window.onload = function() {
    
    const btn = document.getElementById('calculateBtn');
    // Tell the button: "When someone clicks you, run the function calculatePAYE"
    btn.addEventListener('click', calculatePAYE);
    
    // Also run once at start to show default 0 values
    calculatePAYE();
};

// ---------- 2. Main function – runs every time the button is clicked ----------
function calculatePAYE() {

    // --- READ USER INPUTS (as text, then convert to numbers) ---
    const basicPayInput = document.getElementById('basicPay').value;
    const allowancesInput = document.getElementById('allowances').value;

    // parseFloat converts text like "8500" to the number 8500.00
    // If input is empty or not a number, use 0 instead.
    const basic = parseFloat(basicPayInput) || 0;
    const allowances = parseFloat(allowancesInput) || 0;

    // --- STEP 1: Calculate Gross Pay ---
    const gross = basic + allowances;
    // Display Gross Pay in the <span> with id="grossPayDisplay"
    document.getElementById('grossPayDisplay').innerHTML = 'K ' + gross.toFixed(2);

    // --- STEP 2: Calculate Statutory Contributions ---
    const napsa = gross * 0.05;    // 5% NAPSA
    const nhi = gross * 0.01;      // 1% NHI
    const totalContributions = napsa + nhi;

    // Display them
    document.getElementById('napsaDisplay').innerHTML = 'K ' + napsa.toFixed(2);
    document.getElementById('nhiDisplay').innerHTML = 'K ' + nhi.toFixed(2);
    document.getElementById('totalContributions').innerHTML = 'K ' + totalContributions.toFixed(2);

    // --- STEP 3: Calculate Taxable Income ---
    let taxable = gross - totalContributions;
    if (taxable < 0) taxable = 0;   // never negative

    // --- STEP 4: Calculate PAYE using the four tax brackets ---
    // We will keep track of "remaining" income that hasn't been taxed yet.
    let remaining = taxable;
    let tax = 0;

    // Band 1: First 5,100 @ 0%
    let band1Amount = Math.min(remaining, 5100);
    tax += band1Amount * 0;          // 0% tax
    remaining -= band1Amount;

    // Band 2: Next 2,000 @ 20% (5,101 – 7,100)
    let band2Amount = Math.min(remaining, 2000);
    let band2Tax = band2Amount * 0.20;
    tax += band2Tax;
    remaining -= band2Amount;

    // Band 3: Next 2,100 @ 30% (7,101 – 9,200)
    let band3Amount = Math.min(remaining, 2100);
    let band3Tax = band3Amount * 0.30;
    tax += band3Tax;
    remaining -= band3Amount;

    // Band 4: Remaining above 9,200 @ 37%
    let band4Amount = remaining;     // whatever is left
    let band4Tax = band4Amount * 0.37;
    tax += band4Tax;
    // remaining becomes 0, we don't need it further

    // Round tax to 2 decimal places (Zambian Kwacha)
    tax = Math.round(tax * 100) / 100;

    // --- STEP 5: Fill the tax table with the amounts and tax due for each band ---
    document.getElementById('band1Income').innerHTML = band1Amount.toFixed(2);
    document.getElementById('band1Tax').innerHTML = '0.00';   // always 0

    document.getElementById('band2Income').innerHTML = band2Amount.toFixed(2);
    document.getElementById('band2Tax').innerHTML = band2Tax.toFixed(2);

    document.getElementById('band3Income').innerHTML = band3Amount.toFixed(2);
    document.getElementById('band3Tax').innerHTML = band3Tax.toFixed(2);

    document.getElementById('band4Income').innerHTML = band4Amount.toFixed(2);
    document.getElementById('band4Tax').innerHTML = band4Tax.toFixed(2);

    // --- STEP 6: Calculate total deductions and net salary ---
    const totalDeductions = totalContributions + tax;
    const netSalary = gross - totalDeductions;

    // Display the summary
    document.getElementById('totalPAYE').innerHTML = 'K ' + tax.toFixed(2);
    document.getElementById('totalDeductions').innerHTML = 'K ' + totalDeductions.toFixed(2);
    document.getElementById('netSalary').innerHTML = 'K ' + netSalary.toFixed(2);
}