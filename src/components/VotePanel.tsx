"use client";

import { getAddress, isConnected, signTransaction } from "@stellar/freighter-api";
import { useState } from "react";
import * as StellarSdk from "stellar-sdk";

type Side = "burger" | "pizza";

function VoteCard({ side, title, kicker, onVote }: { side: Side; title: string; kicker: string; onVote: () => void; }) {
  const accentClass = side === "burger" ? "red" : "blue";
  const btnClass = side === "burger" ? "btn-accent-red" : "btn-accent-blue";
  return (
    <section className="card">
      <div className={`card-accent ${accentClass}`} />
      <div className="card-inner">
        <p className="card-kicker">{kicker}</p>
        <h2 className="card-title">{title}</h2>
        <div className="card-actions">
          <button type="button" className={`btn ${btnClass}`} onClick={onVote}>SEÇİMİNİ YAP</button>
        </div>
      </div>
    </section>
  );
}

export function VotePanel() {
  const [loading, setLoading] = useState(false);

  const handleVote = async (choice: "BURGER" | "PIZZA") => {
    setLoading(true);
    try {
      if (!(await isConnected())) { 
        alert("Cüzdan bağlı değil!"); 
        setLoading(false);
        return; 
      }
      
      const user = await getAddress();
      if (!user || !user.address) return;

      const server = new StellarSdk.Horizon.Server("https://horizon-testnet.stellar.org");
      const account = await server.loadAccount(user.address);
      
      const networkPassphrase = StellarSdk.Networks.TESTNET;

      // HATAYI ÇÖZEN KRİTİK DEĞİŞİKLİK: 
      // e.switch hatasını önlemek için Memo.text() metodunu statik olarak çağırıyoruz.
      const memo = StellarSdk.Memo.text(`VOTE:${choice}`);

      const transaction = new StellarSdk.TransactionBuilder(account, {
        fee: StellarSdk.BASE_FEE,
        networkPassphrase,
      })
        .addOperation(StellarSdk.Operation.payment({
          destination: user.address,
          asset: StellarSdk.Asset.native(),
          amount: "0.00001", 
        }))
        .addMemo(memo) 
        .setTimeout(60)
        .build();

      const xdr = transaction.toXDR();

      // Freighter `signTransaction` döndürdüğü obje: { signedTxXdr, signerAddress, ... }
      const { signedTxXdr } = await signTransaction(xdr, {
        networkPassphrase,
      });

      const result = await server.submitTransaction(
        new StellarSdk.Transaction(signedTxXdr, networkPassphrase),
      );

      // Backend API - off-chain vote registry
      try {
        await fetch("/api/vote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            choice,
            address: user.address,
            txHash: result.hash,
          }),
        });
      } catch (e) {
        console.error("Vote API error (non-blocking):", e);
      }

      alert(
        `TEBRİKLER! 🎉 \n\nOyunuz "${choice}" notuyla Stellar Testnet üzerinde işlendi.\n\nTx hash: ${result.hash}`,
      );

    } catch (err: any) {
      console.error("Detaylı Hata:", err);
      alert(`Hata: İşlem sırasında bir sorun oluştu. Sayfayı yenileyip tekrar deneyebilirsiniz.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`panel ${loading ? "opacity-50 pointer-events-none" : ""}`}>
      <VoteCard
        side="burger"
        title="BURGER"
        kicker="Red faction // juicy stack"
        onVote={() => handleVote("BURGER")}
      />
      <VoteCard
        side="pizza"
        title="PIZZA"
        kicker="Blue faction // crispy slice"
        onVote={() => handleVote("PIZZA")}
      />
      
      {loading && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 text-white font-bold text-2xl animate-pulse">
          LÜTFEN CÜZDAN ONAYI VERİN...
        </div>
      )}
    </div>
  );
}