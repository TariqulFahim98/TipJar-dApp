import React, { useEffect, useState } from "react";
import { ethers } from "ethers";

const TipList = ({ contract, account }) => {
  const [tips, setTips] = useState([]);

  // Function to load all tips from the blockchain
  const loadTips = async () => {
    try {
      const allTips = await contract.getAllTips();
      const cleanedTips = allTips.map((tip) => ({
        from: tip.from,
        name: tip.name,
        message: tip.message,
        timestamp: new Date(tip.timestamp * 1000).toLocaleString(),
      }));
      setTips(cleanedTips);
    } catch (error) {
      console.error("Error loading tips:", error);
    }
  };

  // Load tips on component mount
  useEffect(() => {
    if (contract) {
      loadTips();

      // Listen for new Tip events and update UI in real time
      contract.on("NewTip", (from, timestamp, name, message) => {
        setTips((prevTips) => [
          ...prevTips,
          {
            from,
            timestamp: new Date(timestamp * 1000).toLocaleString(),
            name,
            message,
          },
        ]);
      });

      // Cleanup event listener when component unmounts
      return () => {
        contract.removeAllListeners("NewTip");
      };
    }
  }, [contract]);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>💬 Recent Tips</h2>
      {tips.length === 0 ? (
        <p>No tips yet. Be the first to send one!</p>
      ) : (
        tips
          .slice(0)
          .reverse()
          .map((tip, index) => (
            <div key={index} style={styles.tipCard}>
              <p><strong>From:</strong> {tip.name} ({tip.from})</p>
              <p><strong>Message:</strong> {tip.message}</p>
              <p style={styles.timestamp}>{tip.timestamp}</p>
            </div>
          ))
      )}
    </div>
  );
};

// Simple inline styling
const styles = {
  container: {
    width: "80%",
    margin: "20px auto",
    padding: "20px",
    borderRadius: "12px",
    backgroundColor: "#f7f7f7",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    color: "#333",
  },
  tipCard: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    marginBottom: "10px",
    backgroundColor: "white",
  },
  timestamp: {
    fontSize: "0.85rem",
    color: "#666",
    marginTop: "5px",
  },
};

export default TipList;
