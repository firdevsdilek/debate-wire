"use client";

import { isConnected, getAddress, setAllowed } from "@stellar/freighter-api";
import { useState } from "react";

export function Navbar() {
  const [address, setAddress] = useState("");

  const handleConnect = async () => {
    try {
      const connected = await isConnected();
      
      if (connected) {
        // Bu satır senin image_f50c95.png'deki pencereyi açmanı sağlar
        await setAllowed(); 
        
        const user = await getAddress();
        
        if (user && user.address) {
          setAddress(user.address);
          alert("BAĞLANTI BAŞARILI: " + user.address);
        }
      } else {
        alert("Freighter yüklü değil!");
      }
    } catch (err) {
      console.error(err);
      alert("Cüzdan onayı reddedildi.");
    }
  };

  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand">
          <div className="brand-title">DEBATE_WIRE</div>
          <div className="brand-sub">// STEL-01</div>
        </div>

        <button 
          type="button" 
          onClick={handleConnect} 
          className="btn"
          style={{ 
            backgroundColor: address ? '#4ade80' : '#facc15',
            color: 'black',
            fontWeight: '900',
            padding: '8px 24px',
            border: '4px solid black',
            cursor: 'pointer'
          }}
        >
          {address
            ? `${address.slice(0, 5)}...${address.slice(-5)}`
            : "CONNECT WALLET"}
        </button>
      </div>
    </header>
  );
}