import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function POST(req: NextRequest) {
  const { nom, prenom, login, mot_de_passe, whatsapp, mail } = await req.json();

  try {
    await db.execute(
      "INSERT INTO users (nom, prenom, login, mot_de_passe, whatsapp, mail) VALUES (?, ?, ?, ?, ?, ?)",
      [nom, prenom, login, mot_de_passe, whatsapp, mail]
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erreur inscription" }, { status: 500 });
  }
}