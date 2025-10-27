import React, { useState } from "react";
import axios from "axios";

function Add() {
  const [msg, setMsg] = useState(null);
  const [expense, setExpense] = useState({
    id: "",
    category: "",
    amount: "",
    date: "",
    note: "",
  });

  const handleAdd = async () => {
    if (!expense.id || !expense.category || !expense.amount || !expense.date || !expense.note) {
      setMsg("Please fill in all fields.");
      return;
    }

    try {
      const resp = await axios.post("https://assignment-backend-opyp.onrender.com/expenses", {
        id: parseInt(expense.id),
        category: expense.category.trim(),
        amount: parseFloat(expense.amount),
        date: expense.date,
        note: expense.note.trim(),
      });

      setMsg(resp.data.msg || "Expense added successfully!");
      setExpense({ id: "", category: "", amount: "", date: "", note: "" });
    } catch (e) {
      setMsg("Error adding expense.");
      console.error(e);
    }
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          padding: 0;
          background: linear-gradient(to bottom right, #f0fff4, #e8f5e9);
          font-family: "Poppins", sans-serif;
        }

        .add-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .add-card {
          background-color: #ffffff;
          padding: 30px 40px;
          border-radius: 15px;
          box-shadow: 0 4px 20px rgba(129, 199, 132, 0.4);
          width: 100%;
          max-width: 420px;
          border: 1px solid #a5d6a7;
        }

        .add-title {
          text-align: center;
          color: #2e7d32;
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 25px;
        }

        .input-group {
          margin-bottom: 18px;
        }

        .input-group label {
          display: block;
          font-weight: 500;
          color: #1b5e20;
          margin-bottom: 6px;
        }

        .input-group input {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #81c784;
          border-radius: 8px;
          outline: none;
          transition: 0.2s;
        }

        .input-group input:focus {
          border-color: #2e7d32;
          box-shadow: 0 0 5px rgba(46, 125, 50, 0.3);
        }

        .add-button {
          width: 100%;
          padding: 12px;
          background-color: #388e3c;
          color: white;
          font-weight: bold;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: 0.3s;
        }

        .add-button:hover {
          background-color: #2e7d32;
          transform: scale(1.03);
        }

        .message {
          margin-top: 15px;
          text-align: center;
          color: #1b5e20;
          font-weight: 500;
          background-color: #e8f5e9;
          border: 1px solid #a5d6a7;
          padding: 10px;
          border-radius: 6px;
        }
      `}</style>

      <div className="add-container">
        <div className="add-card">
          <h1 className="add-title">Add New Expense</h1>

          <div className="input-group">
            <label>Expense ID</label>
            <input
              type="number"
              value={expense.id}
              onChange={(e) => setExpense({ ...expense, id: e.target.value })}
              placeholder="Enter Expense ID"
            />
          </div>

          <div className="input-group">
            <label>Category</label>
            <input
              type="text"
              value={expense.category}
              onChange={(e) => setExpense({ ...expense, category: e.target.value })}
              placeholder="Enter Category (e.g., Food, Travel)"
            />
          </div>

          <div className="input-group">
            <label>Amount</label>
            <input
              type="number"
              value={expense.amount}
              onChange={(e) => setExpense({ ...expense, amount: e.target.value })}
              placeholder="Enter Amount"
            />
          </div>

          <div className="input-group">
            <label>Date</label>
            <input
              type="date"
              value={expense.date}
              onChange={(e) => setExpense({ ...expense, date: e.target.value })}
            />
          </div>

          <div className="input-group">
            <label>Note</label>
            <input
              type="text"
              value={expense.note}
              onChange={(e) => setExpense({ ...expense, note: e.target.value })}
              placeholder="Enter Note (optional)"
            />
          </div>

          <button className="add-button" onClick={handleAdd}>
            Add Expense
          </button>

          {msg && <p className="message">{msg}</p>}
        </div>
      </div>
    </>
  );
}

export default Add;
