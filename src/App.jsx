import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [transactions, setTransactions] = useState([])
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('income')
  const [category, setCategory] = useState('salary')

  // Load transactions from localStorage on mount
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions')
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions))
    }
  }, [])

  // Save transactions to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions))
  }, [transactions])

  // Calculate balance
  const balance = transactions.reduce((acc, transaction) => {
    return transaction.type === 'income' ? acc + transaction.amount : acc - transaction.amount
  }, 0)

  // Calculate total income
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0)

  // Calculate total expenses
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!description || !amount) {
      alert('Please fill in all fields')
      return
    }

    const newTransaction = {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toLocaleDateString()
    }

    setTransactions([newTransaction, ...transactions])
    setDescription('')
    setAmount('')
    setCategory(type === 'income' ? 'salary' : 'food')
  }

  const handleDelete = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  const incomeCategories = ['salary', 'freelance', 'investment', 'gift', 'other']
  const expenseCategories = ['food', 'transport', 'utilities', 'entertainment', 'shopping', 'health', 'other']

  return (
    <div className="app">
      <h1>💰 Money Manager</h1>
      
      <div className="balance-section">
        <div className="balance-card main">
          <h3>Total Balance</h3>
          <p className={balance >= 0 ? 'positive' : 'negative'}>
            ${balance.toFixed(2)}
          </p>
        </div>
        <div className="balance-card income">
          <h3>Income</h3>
          <p>${totalIncome.toFixed(2)}</p>
        </div>
        <div className="balance-card expense">
          <h3>Expenses</h3>
          <p>${totalExpenses.toFixed(2)}</p>
        </div>
      </div>

      <div className="form-section">
        <h2>Add Transaction</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Type</label>
              <select 
                value={type} 
                onChange={(e) => {
                  setType(e.target.value)
                  setCategory(e.target.value === 'income' ? 'salary' : 'food')
                }}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            <div className="form-group">
              <label>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {(type === 'income' ? incomeCategories : expenseCategories).map(cat => (
                  <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter description..."
            />
          </div>

          <div className="form-group">
            <label>Amount</label>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
            />
          </div>

          <button type="submit" className="submit-btn">Add Transaction</button>
        </form>
      </div>

      <div className="transactions-section">
        <h2>Transaction History</h2>
        {transactions.length === 0 ? (
          <p className="empty-state">No transactions yet. Add your first transaction above!</p>
        ) : (
          <div className="transactions-list">
            {transactions.map(transaction => (
              <div key={transaction.id} className={`transaction-item ${transaction.type}`}>
                <div className="transaction-info">
                  <div className="transaction-header">
                    <span className="description">{transaction.description}</span>
                    <span className={`amount ${transaction.type}`}>
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                    </span>
                  </div>
                  <div className="transaction-meta">
                    <span className="category">{transaction.category}</span>
                    <span className="date">{transaction.date}</span>
                  </div>
                </div>
                <button 
                  className="delete-btn" 
                  onClick={() => handleDelete(transaction.id)}
                  title="Delete transaction"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
