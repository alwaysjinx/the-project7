import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function POST(req: NextRequest) {
  const { user_id, adresse_ip } = await req.json();
  const now = new Date();
  const date = now.toISOString().split("T")[0];
  const heure = now.toTimeString().split(" ")[0];

  try {
    await db.execute(
      "INSERT INTO historique (user_id, adresse_ip, date, heure) VALUES (?, ?, ?, ?)",
      [user_id, adresse_ip, date, heure]
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erreur historique" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const user_id = searchParams.get("user_id");

  try {
    const [rows] = await db.execute(
      "SELECT * FROM historique WHERE user_id = ? ORDER BY date DESC, heure DESC",
      [user_id]
    );
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erreur serveur" }, { status: 500 });
  }
}