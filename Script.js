// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Close mobile menu when clicking a link
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            document.getElementById('navMenu').classList.remove('active');
        });
    });
});

// ============================================
// LOAN CALCULATOR LOGIC
// Formula: Total Repayment = P + (P × r × t)
// Where P = Principal, r = rate (as decimal), t = time (in years)
// ============================================
function formatNumber(num) {
    return 'RWF ' + Math.round(num).toLocaleString('en-US');
}

function calculateLoan() {
    // Check if calculator elements exist (only on calculator page)
    if (!document.getElementById('loanAmount')) {
        return;
    }
    
    // Get input values
    const principal = parseFloat(document.getElementById('loanAmount').value);
    const annualRate = parseFloat(document.getElementById('interestRate').value);
    const termMonths = parseInt(document.getElementById('loanTerm').value);
    
    // Update slider display values
    document.getElementById('loanAmountValue').textContent = formatNumber(principal);
    document.getElementById('loanTermValue').textContent = termMonths + ' months';
    document.getElementById('interestRateValue').textContent = annualRate + '%';
    
    // Calculate using simple interest formula
    // Convert annual rate to decimal and calculate for the term period
    const rateDecimal = annualRate / 100;
    const termYears = termMonths / 12;
    
    // Simple Interest: I = P × r × t
    const totalInterest = principal * rateDecimal * termYears;
    
    // Total Amount = Principal + Interest
    const totalPayment = principal + totalInterest;
    
    // Monthly Payment = Total Amount / Number of Months
    const monthlyPayment = totalPayment / termMonths;
    
    // Update display
    document.getElementById('monthlyPayment').textContent = formatNumber(monthlyPayment);
    document.getElementById('principalAmount').textContent = formatNumber(principal);
    document.getElementById('totalInterest').textContent = formatNumber(totalInterest);
    document.getElementById('totalPayment').textContent = formatNumber(totalPayment);
    document.getElementById('displayRate').textContent = annualRate + '%';
    document.getElementById('displayTerm').textContent = termMonths + ' months';
}

// Calculate on page load if on calculator page
window.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('loanAmount')) {
        calculateLoan();
    }
});

// ============================================
// ALTERNATIVE: COMPOUND INTEREST CALCULATOR
// Uncomment this function and comment out the simple interest version above
// if you want to use compound interest instead
// ============================================
/*
function calculateLoan() {
    if (!document.getElementById('loanAmount')) {
        return;
    }
    
    const principal = parseFloat(document.getElementById('loanAmount').value);
    const annualRate = parseFloat(document.getElementById('interestRate').value);
    const termMonths = parseInt(document.getElementById('loanTerm').value);
    
    // Update slider displays
    document.getElementById('loanAmountValue').textContent = formatNumber(principal);
    document.getElementById('loanTermValue').textContent = termMonths + ' months';
    document.getElementById('interestRateValue').textContent = annualRate + '%';
    
    // Compound Interest Formula: M = P * [r(1+r)^n] / [(1+r)^n - 1]
    // Where: M = monthly payment, P = principal, r = monthly rate, n = number of payments
    const monthlyRate = (annualRate / 100) / 12;
    const numPayments = termMonths;
    
    let monthlyPayment;
    if (monthlyRate === 0) {
        monthlyPayment = principal / numPayments;
    } else {
        monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                        (Math.pow(1 + monthlyRate, numPayments) - 1);
    }
    
    const totalPayment = monthlyPayment * numPayments;
    const totalInterest = totalPayment - principal;
    
    // Update display
    document.getElementById('monthlyPayment').textContent = formatNumber(monthlyPayment);
    document.getElementById('principalAmount').textContent = formatNumber(principal);
    document.getElementById('totalInterest').textContent = formatNumber(totalInterest);
    document.getElementById('totalPayment').textContent = formatNumber(totalPayment);
    document.getElementById('displayRate').textContent = annualRate + '%';
    document.getElementById('displayTerm').textContent = termMonths + ' months';
}
*/