Mission: Cash-Flow

Cash-Flow is a modern, responsive personal finance dashboard designed to help users track their monthly budget in real-time. Built with vanilla JavaScript, it allows users to set a salary, log expenses, and visualize their remaining balance through an interactive chart.

Features

Real-time Budgeting: Automatically calculates and displays your remaining balance as you add or remove expenses.
Data Persistence: Uses `localStorage` to ensure your financial data is saved even after refreshing the page or closing the browser.
Interactive Visualization: Features a dynamic doughnut chart powered by Chart.js to show the ratio of spending vs. savings.
Smart Alerts: Automatically triggers a warning message and changes UI colors if expenses exceed the total salary.


Tech Stack

HTML5: Semantic structure for the dashboard and input forms.
CSS3**: Custom styling including Flexbox layouts, CSS Gradients, and `@keyframes` animations.
JavaScript (ES6+): Core logic for DOM manipulation, state management, and math operations.
Chart.js: External library used for rendering the responsive doughnut chart.
LocalStorage API: Used for storing user data locally in the browser.

Project Structure


Cash-Flow/
├── index.html   # Main structure and Chart.js CDN integration
├── style.css    # Layout, animations, and responsive design
└── script.js    # Logic for calculations, storage, and chart updates

How to Use

1.  Set Your Budget: Enter your total monthly income in the "Total Salary" field and click Set Salary.
2.  Add Expenses: Input the name of the expense (e.g., "Rent") and the amount, then click Add Expense.
3.  Track in Real-Time: 
     Watch the Doughnut Chart update instantly.
     Review your itemized list of spending below the chart.
4.  Manage Data: Use the Delete button next to any expense to remove it from your records and update your balance.
5.  Overdraft Warning: If your remaining balance goes below zero, a red warning will appear indicating the exact amount you have exceeded.


Key Logic Explained

State Management
The application initializes by checking `localStorage` for existing data:
```javascript
let totalSalary = Number(localStorage.getItem('salary')) || 0;
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
```

Dynamic Updates
Whenever an item is added or deleted, the `updateUI()` function re-calculates the `totalSpent` using the `.reduce()` method and re-renders the Chart.js instance to reflect the new state.

click here to see my project:
        https://expense-tracker-beta-rouge.vercel.app/

Here are some screenshots

<img width="1919" height="1022" alt="Image" src="https://github.com/user-attachments/assets/a006bfcc-fed5-49c1-b212-0f6087a12fd4" />

<img width="1919" height="1017" alt="Image" src="https://github.com/user-attachments/assets/0c1b8105-5b9e-4037-8088-cea8441c6798" />

<img width="1919" height="1029" alt="Image" src="https://github.com/user-attachments/assets/fed8aff2-e9e8-4c76-9b63-c14fe671fb49" />

<img width="1918" height="1026" alt="Image" src="https://github.com/user-attachments/assets/4d39323c-5a47-4790-8779-730e88d37965" />

<img width="1919" height="1027" alt="Image" src="https://github.com/user-attachments/assets/50d27c5a-a33e-4634-ad55-2d7614729d8c" />
