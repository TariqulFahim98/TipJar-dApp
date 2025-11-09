import React, { useState } from "react";
import { ethers } from "ethers";

// 💡 This component gets one prop from App.jsx:
// connectWallet → the function that connects to MetaMask
function WalletConnect({ connectWallet }) {
  // 🧠 Local React state: just to show the connected account
  const [account, setAccount] = useState(null);

  // 🔹 Step 1: Handle wallet connection
  async function handleConnect() {
    try {
      // ask MetaMask for permission to access accounts
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      // store first account in local memory (React state)
      setAccount(accounts[0]);

      // call the function from App.jsx to set provider/signer/contract
      await connectWallet();

      console.log("✅ Wallet connected:", accounts[0]);
    } catch (err) {
      console.error("❌ Failed to connect wallet:", err);
    }
  }

  // 🔹 Step 2: The visible button + account info
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {account ? (
        <p>
          ✅ Connected:{" "}
          <span style={{ color: "green", fontWeight: "bold" }}>
            {account.slice(0, 6)}...{account.slice(-4)}
          </span>
        </p>
      ) : (
        <button
          onClick={handleConnect}
          style={{
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            border: "none",
            color: "white",
            fontSize: "1rem",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Connect Wallet
        </button>
      )}
    </div>
  );
}

export default WalletConnect;
