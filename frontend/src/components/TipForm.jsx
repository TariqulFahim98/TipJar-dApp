import React, { useState } from "react";
import { ethers } from "ethers";

// 💡 TipForm gets one prop: the contract instance (from App.jsx)
function TipForm({ contract }) {
  // 🧠 Step 1 — React states to store user input
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  console.log("TipForm loaded");

  // 🧩 Step 2 — Function to send a tip
  async function sendTip(e) {
    e.preventDefault(); // prevent page reload
    if (!contract) return alert("Contract not found! Connect wallet first.");

    try {
      setLoading(true);
      console.log("⏳ Sending transaction...");

      // convert amount (ETH) → wei (smallest unit)
      const value = ethers.parseEther(amount);

      // call the smart contract function (e.g. sendTip)
      const tx = await contract.sendTip(name, message, { value });

      // wait for it to be mined
      await tx.wait();

      alert("✅ Tip sent successfully!");
      console.log("💰 Transaction mined:", tx.hash);

      // reset input fields
      setName("");
      setMessage("");
      setAmount("");
    } catch (err) {
      console.error("❌ Error sending tip:", err);
      alert("Failed to send tip.");
    } finally {
      setLoading(false);
    }
  }

  // 🧩 Step 3 — The UI
  return (
    <div
      style={{
        margin: "1.5rem auto",
        padding: "1rem",
        width: "300px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h2>☕ Send a Tip</h2>

      <form onSubmit={sendTip}>
        {/* Input for name */}
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={inputStyle}
        />

        {/* Input for message */}
        <input
          type="text"
          placeholder="Your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          style={inputStyle}
        />

        {/* Input for ETH amount */}
        <input
          type="number"
          placeholder="Amount (ETH)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          style={inputStyle}
        />

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007BFF",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            width: "100%",
          }}
        >
          {loading ? "Sending..." : "Send Tip"}
        </button>
      </form>
    </div>
  );
}

// 🎨 Common input styling
const inputStyle = {
  display: "block",
  width: "100%",
  margin: "8px 0",
  padding: "8px",
  borderRadius: "5px",
  border: "1px solid #ccc",
};

export default TipForm;
