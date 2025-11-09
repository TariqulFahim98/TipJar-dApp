import { useState, useEffect } from "react";
import { ethers } from "ethers";
import abi from "./abi.json";
import WalletConnect from "./components/WalletConnect";
import TipForm from "./components/TipForm";
import TipsList from "./components/TipsList";


const CONTRACT_ADDRESS = "0xa098f3a0b83014cc041f9c8d3db59a5d9522a71b";

function App() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [tips, setTips] = useState([]);

  useEffect(() => {
    if (window.ethereum) {
      const p = new ethers.BrowserProvider(window.ethereum);
      setProvider(p);
    }
  }, []);

  async function connectWallet() {
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    const s = await provider.getSigner();
    const c = new ethers.Contract(CONTRACT_ADDRESS, abi, s);
    setSigner(s);
    setContract(c);
  }

  async function fetchTips() {
    const allTips = await contract.getAllTips();
    setTips(allTips);
  }

  return (
    <div>
      <h1>Tip Jar 💰</h1>
      <WalletConnect connectWallet={connectWallet} />
      <TipForm contract={contract} />
      <TipsList tips={tips} />
    </div>
  );
}

export default App;
