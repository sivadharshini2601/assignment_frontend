import React, { useState, useEffect } from "react";
import axios from "axios";

function Home() {
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState(null);

  const handleGet = async () => {
    try {
      const resp = await axios.get("https://assignment-backend-opyp.onrender.com/expenses");
      console.log(resp.data);
      setData(resp.data);
      setMsg(resp.data.msg);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    handleGet();
  }, []);

  return (
    <>
      {/* Inline CSS */}
      <style>{`
        body {
          margin: 0;
          padding: 0;
          background: linear-gradient(to bottom right, #f1f8e9, #e8f5e9);
          font-family: "Poppins", sans-serif;
        }

        .home-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          padding-top: 60px;
        }

        .home-title {
          color: #2e7d32;
          font-size: 32px;
          font-weight: bold;
          margin-bottom: 25px;
        }

        .expense-card {
          background-color: #ffffff;
          border: 1px solid #a5d6a7;
          border-radius: 12px;
          padding: 20px 25px;
          margin: 10px 0;
          width: 340px;
          box-shadow: 0 3px 10px rgba(129, 199, 132, 0.4);
          text-align: left;
          transition: transform 0.2s, box-shadow 0.3s;
        }

        .expense-card:hover {
          transform: scale(1.02);
          box-shadow: 0 5px 15px rgba(56, 142, 60, 0.3);
        }

        .expense-id {
          font-weight: 600;
          color: #1b5e20;
        }

        .expense-category {
          font-size: 18px;
          color: #2e7d32;
          margin-top: 5px;
        }

        .expense-amount {
          color: #388e3c;
          font-size: 15px;
          margin-top: 2px;
        }

        .expense-date {
          color: #4caf50;
          font-size: 14px;
          margin-top: 2px;
        }

        .expense-note {
          color: #558b2f;
          font-size: 14px;
          margin-top: 2px;
        }

        .no-data {
          color: #1b5e20;
          font-size: 20px;
          background-color: #e8f5e9;
          padding: 10px 15px;
          border-radius: 8px;
          border: 1px solid #a5d6a7;
        }

        .msg {
          margin-top: 20px;
          color: #2e7d32;
          background-color: #f1f8e9;
          border: 1px solid #a5d6a7;
          padding: 10px 15px;
          border-radius: 8px;
          font-weight: 500;
        }
      `}</style>

      <div className="home-container">
        <h1 className="home-title">Personal Expenses</h1>

        {data && data.length > 0 ? (
          data.map((e) => (
            <div key={e.id} className="expense-card">
              <div className="expense-id">Expense ID: {e.id}</div>
              <div className="expense-category">Category: {e.category}</div>
              <div className="expense-amount">Amount: ₹{e.amount}</div>
              <div className="expense-date">Date: {e.date}</div>
              <div className="expense-note">Note: {e.note}</div>
            </div>
          ))
        ) : (
          <h2 className="no-data">No expenses available</h2>
        )}

        {msg && <p className="msg">{msg}</p>}
      </div>
    </>
  );
}

export default Home;
