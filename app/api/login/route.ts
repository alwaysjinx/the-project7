import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function POST(req: NextRequest) {
  const { login, mot_de_passe } = await req.json();

  try {
    const [rows]: any = await db.execute(
      "SELECT * FROM users WHERE login = ? AND mot_de_passe = ?",
      [login, mot_de_passe]
    );

    if (rows.length > 0) {
      return NextResponse.json({ success: true, user: rows[0] });
    } else {
      return NextResponse.json({ success: false, error: "Identifiants incorrects" }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erreur serveur" }, { status: 500 });
  }
}