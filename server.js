const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

let expenses = [];
let nextId = 1;

function getTotalSpent() {
    let total = 0;
    for (let i = 0; i < expenses.length; i++) {
        total = total + expenses[i].amount;
    }
    return total;
}

app.get('/', function(req, res) {
    const totalSpent = getTotalSpent();
    res.render('home', { totalSpent: totalSpent });
});

app.get('/add-expense', function(req, res) {
    res.render('add-expense');
});

app.post('/add-expense', function(req, res) {
    const description = req.body.description;
    const amount = req.body.amount;
    const category = req.body.category;
    
    if (!description || !amount || amount <= 0) {
        return res.send('Invalid input. Please go back and try again.');
    }
    
    const newExpense = {
        id: nextId,
        description: description,
        amount: parseFloat(amount),
        category: category || 'Other'
    };
    
    expenses.push(newExpense);
    nextId = nextId + 1;
    res.redirect('/view-expenses');
});

app.get('/view-expenses', function(req, res) {
    const totalSpent = getTotalSpent();
    res.render('view-expenses', { expenses: expenses, totalSpent: totalSpent });
});

app.post('/delete-expense/:id', function(req, res) {
    const id = parseInt(req.params.id);
    let newExpenses = [];
    for (let i = 0; i < expenses.length; i++) {
        if (expenses[i].id !== id) {
            newExpenses.push(expenses[i]);
        }
    }
    expenses = newExpenses;
    res.redirect('/view-expenses');
});

app.listen(PORT, function() {
    console.log('PennyWise running at http://localhost:' + PORT);
});