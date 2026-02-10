## The Great Debate dApp – Burger vs Pizza on Stellar Testnet

🔗 **Live Demo:** [debate-wire.vercel.app](https://debate-wire.vercel.app)

The Great Debate is a retro‑brutalist, full‑stack Stellar dApp where users vote between **BURGER** and **PIZZA**.  
Each vote is recorded **on Stellar Testnet** and mirrored to a simple backend API so the app can display aggregated results.

Tech stack:
- **Frontend**: Next.js App Router, React, custom CSS (retro‑brutalist UI)
- **Wallet / Signing**: Freighter (`@stellar/freighter-api`)
- **Blockchain**: Stellar Testnet via Horizon (`@stellar/stellar-sdk`)
- **Backend**: Next.js API route (`/api/vote`) for off‑chain vote registry

---

## Features

- **Wallet connect bar** (`Navbar`):
  - Connects to Freighter on Stellar Testnet.
  - Shows the shortened connected address once approved.

- **On‑chain voting panel** (`VotePanel`):
  - Two main cards: **BURGER** (red accent) and **PIZZA** (blue accent).
  - Each vote:
    - Builds a Stellar transaction with a text memo `VOTE:BURGER` or `VOTE:PIZZA`.
    - Uses Freighter to sign the transaction.
    - Submits it to **Horizon Testnet**.
    - Sends a POST request to `/api/vote` to store the choice, address and tx hash off‑chain.

- **Backend API** (`src/app/api/vote/route.ts`):
  - `GET /api/vote` → returns current vote totals and last votes.
  - `POST /api/vote` → accepts `{ choice, address, txHash }` and updates in‑memory totals.

---

## Setup & Installation

Requirements:
- Node.js 18+ and npm
- Freighter browser extension installed and set to **Testnet**

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## How It Works (Architecture)

- **Frontend flow**
  1. User opens the dApp and clicks **CONNECT WALLET** in the top bar.
  2. Freighter prompts for permission; on approval, the user address is stored in React state.
  3. User selects **BURGER** or **PIZZA** in the voting panel.
  4. The dApp:
     - Loads the current account from Horizon Testnet.
     - Builds a tiny payment transaction with memo `VOTE:<CHOICE>`.
     - Calls `signTransaction` from Freighter and then submits the signed XDR to Horizon.
  5. After a successful submit:
     - The app calls `/api/vote` with `{ choice, address, txHash }`.

- **Backend flow**
  - `src/app/api/vote/route.ts` keeps an in‑memory list of votes and simple totals.
  - This demonstrates a **full‑stack** dApp: UI + wallet + Stellar + backend API.

---

## On‑chain Proof (Explorer Memo)

After casting a vote, you can verify it on **Stellar Testnet Explorer**:

- Open your account in the explorer and go to the **History** tab.
- Click the latest `0.00001 XLM` payment transaction created by the dApp.
- In the **Summary** section of that transaction you will see a line:
  - `Memo (TEXT): VOTE:BURGER` or
  - `Memo (TEXT): VOTE:PIZZA`

This memo proves that the choice you made in the UI is embedded into the on‑chain transaction on Stellar Testnet.  
You can include a screenshot of this Summary panel (with the `Memo (TEXT): VOTE:...` line visible) in your project report as on‑chain evidence.

---

## Deployment

You can deploy this project to Vercel:

1. Commit the project to a **public GitHub repository**.
2. Go to Vercel, import the repository and deploy with default Next.js settings.
3. Make sure Freighter is set to **Testnet** when using the live URL.

The dApp will then be publicly accessible and fully meet the requirements:
frontend + backend, Stellar integration, and running on Stellar Testnet.

