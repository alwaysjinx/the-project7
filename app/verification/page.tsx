"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Verification() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleVerifier() {
    setLoading(true);
    setErreur("");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const res = await fetch(`/api/send-code?user_id=${user.id}&code=${code}`);
    const data = await res.json();

    if (data.success) {
      router.push("/plateforme");
    } else {
      setErreur("Code incorrect, réessayez");
    }
    setLoading(false);
  }

  async function handleRenvoyer() {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    await fetch("/api/send-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mail: user.mail, whatsapp: user.whatsapp, user_id: user.id }),
    });
    setErreur("Code renvoyé !");
  }

  return (
    <div className="card">
      <div className="badge">📱 Vérification</div>
      <h1>Code envoyé</h1>
      <p className="subtitle">Code reçu par mail et WhatsApp</p>
      <div className="field">
        <label>Entrez le code</label>
        <input
          className="otp-input"
          type="text"
          maxLength={6}
          placeholder="_ _ _ _ _ _"
          value={code}
          onChange={e => setCode(e.target.value.replace(/\D/g, ""))}
        />
      </div>
      {erreur && <p style={{ color: erreur === "Code renvoyé !" ? "green" : "red", fontSize: "0.85rem", marginTop: "0.5rem" }}>{erreur}</p>}
      <button className="btn btn-primary" onClick={handleVerifier} disabled={loading}>
        {loading ? "Vérification..." : "Vérifier →"}
      </button>
      <button className="btn btn-secondary" onClick={handleRenvoyer} style={{ marginTop: "0.75rem" }}>
        Renvoyer le code
      </button>
      <button className="btn btn-ghost" style={{ display: "block", margin: "0.5rem auto 0" }} onClick={() => router.push("/")}>
        ← Retour à l'accueil
      </button>
    </div>
  );
}