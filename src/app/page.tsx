import { Navbar } from "../components/Navbar";
import { VotePanel } from "../components/VotePanel";

export default function Home() {
  return (
    <div>
      <Navbar />
      <main className="container page">
        <div className="tag">Live Discussion: Burger vs Pizza</div>
        <VotePanel />
      </main>
    </div>
  );
}
