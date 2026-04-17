const salaryInput = document.getElementById('salaryInput');
const setSalaryBtn = document.getElementById('setSalaryBtn');
const expName = document.getElementById('expName');
const expAmount = document.getElementById('expAmount');
const addExpenseBtn = document.getElementById('addExpenseBtn');
const displaySalary = document.getElementById('displaySalary');
const displayBalance = document.getElementById('displayBalance');
const expenseList = document.getElementById('expenseList');

let totalSalary = Number(localStorage.getItem('salary')) || 0;
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
let myChart;

function init() {
    updateUI();
    renderExpenses();
}


function updateUI() {
    const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
    const balance = totalSalary - totalSpent;

    displaySalary.innerText = totalSalary.toLocaleString();
    displayBalance.innerText = balance.toLocaleString();

    localStorage.setItem('salary', totalSalary);
    localStorage.setItem('expenses', JSON.stringify(expenses));

    updateChart(totalSpent, balance);
}

function renderExpenses() {
    expenseList.innerHTML = "";
    expenses.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span><strong>${item.name}</strong>: $${item.amount}</span>
            <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
        `;
        expenseList.appendChild(li);
    });
}

addExpenseBtn.addEventListener('click', () => {
    const name = expName.value;
    const amount = Number(expAmount.value);

    if (name && amount > 0) {
        expenses.push({ name, amount });
        expName.value = "";
        expAmount.value = "";
        renderExpenses();
        updateUI();
    } else {
        alert("Enter valid expense details!");
    }
});


function deleteExpense(index) {
    expenses.splice(index, 1);
    renderExpenses();
    updateUI();
}

setSalaryBtn.addEventListener('click', () => {
    totalSalary = Number(salaryInput.value);
    salaryInput.value = "";
    updateUI();
});

function updateChart(spent, remaining) {
    const ctx = document.getElementById('balanceChart').getContext('2d');
    
    if (myChart) myChart.destroy();

    myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Spent', 'Remaining'],
            datasets: [{
                data: [spent, remaining < 0 ? 0 : remaining],
                backgroundColor: ['#ff4757', '#2ed573'],
                borderWidth: 0
            }]
        },
        options: {
            plugins: { legend: { display: false } }
        }
    });
}

function updateUI() {
    const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
    const balance = totalSalary - totalSpent;
    const warningElement = document.getElementById('warningMessage');

    displaySalary.innerText = totalSalary.toLocaleString();
    displayBalance.innerText = balance.toLocaleString();

    if (balance < 0) {
        const exceededAmount = Math.abs(balance);
        warningElement.innerText = `⚠️ Warning: You have exceeded your salary by $${exceededAmount.toLocaleString()}!`;
        warningElement.style.display = "block";
        displayBalance.style.color = "#ff4757"; // Change balance text to red
    } else {
        warningElement.style.display = "none";
        displayBalance.style.color = "#27ae60"; // Change balance text back to green
    }

    localStorage.setItem('salary', totalSalary);
    localStorage.setItem('expenses', JSON.stringify(expenses));

    updateChart(totalSpent, balance);
}

init();