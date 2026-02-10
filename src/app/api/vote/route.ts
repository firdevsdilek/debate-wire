import { NextRequest, NextResponse } from "next/server";

type Choice = "BURGER" | "PIZZA";

type VoteRecord = {
  choice: Choice;
  address: string;
  txHash: string;
  at: string;
};

const totals: Record<Choice, number> = {
  BURGER: 0,
  PIZZA: 0,
};

const history: VoteRecord[] = [];

export async function GET() {
  return NextResponse.json({
    totals,
    lastVotes: history.slice(-20).reverse(),
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  if (!body) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { choice, address, txHash } = body as {
    choice?: Choice;
    address?: string;
    txHash?: string;
  };

  if (choice !== "BURGER" && choice !== "PIZZA") {
    return NextResponse.json(
      { error: "Invalid choice. Must be BURGER or PIZZA." },
      { status: 400 },
    );
  }

  if (!address || !txHash) {
    return NextResponse.json(
      { error: "Missing address or txHash." },
      { status: 400 },
    );
  }

  totals[choice] += 1;
  history.push({
    choice,
    address,
    txHash,
    at: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    totals,
  });
}

