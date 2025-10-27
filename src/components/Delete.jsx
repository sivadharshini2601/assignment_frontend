import React, { useState } from "react";
import axios from "axios";

function Delete() {
  const [msg, setMsg] = useState(null);
  const [expenseId, setExpenseId] = useState("");

  const handleDelete = async () => {
    if (!expenseId.trim()) {
      setMsg("Please enter a valid Expense ID.");
      return;
    }

    try {
      const resp = await axios.delete(`https://assignment-backend-opyp.onrender.com/expenses/${expenseId}`);
      setMsg(resp.data.msg);
      setExpenseId("");
    } catch (e) {
      if (e.response && e.response.status === 404) {
        setMsg("Expense not found!");
      } else {
        setMsg("Error deleting expense.");
      }
      console.error(e);
    }
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          padding: 0;
          background: linear-gradient(to bottom right, #e8f5e9, #f1f8e9);
          font-family: "Poppins", sans-serif;
        }

        .delete-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .delete-card {
          background-color: #ffffff;
          padding: 30px 40px;
          border-radius: 15px;
          box-shadow: 0 4px 20px rgba(165, 214, 167, 0.4);
          width: 100%;
          max-width: 400px;
          border: 1px solid #a5d6a7;
        }

        .delete-title {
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
          border-color: #388e3c;
          box-shadow: 0 0 5px rgba(56, 142, 60, 0.3);
        }

        .delete-button {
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

        .delete-button:hover {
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

      <div className="delete-container">
        <div className="delete-card">
          <h1 className="delete-title">Delete Expense</h1>

          <div className="input-group">
            <label>Expense ID</label>
            <input
              type="text"
              value={expenseId}
              onChange={(e) => setExpenseId(e.target.value)}
              placeholder="Enter Expense ID"
            />
          </div>

          <button className="delete-button" onClick={handleDelete}>
            Delete Expense
          </button>

          {msg && <p className="message">{msg}</p>}
        </div>
      </div>
    </>
  );
}

export default Delete;
