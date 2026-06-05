import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

function genererCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

const codes: Record<string, string> = {};

export async function POST(req: NextRequest) {
  const { mail, user_id } = await req.json();
  const code = genererCode();
  codes[user_id] = code;

  try {
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: mail,
      subject: "Votre code de vérification",
      html: `<h2>Votre code : <strong>${code}</strong></h2><p>Ce code expire dans 10 minutes.</p>`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erreur envoi mail" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const user_id = searchParams.get("user_id");
  const code = searchParams.get("code");

  if (user_id && codes[user_id] === code) {
    delete codes[user_id];
    return NextResponse.json({ success: true });
  }
  return NextResponse.json({ success: false, error: "Code incorrect" }, { status: 400 });
}