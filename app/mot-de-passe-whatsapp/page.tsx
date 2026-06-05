"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function MdpWhatsapp() {
  const router = useRouter();
  const [numero, setNumero] = useState("");

  return (
    <div className="card">
      <div className="badge">💬 WhatsApp</div>
      <h1>Mot de passe oublié</h1>
      <p className="subtitle">Recevez un code par WhatsApp</p>
      <div className="field">
        <label>Votre numéro</label>
        <input type="tel" placeholder="+229 00 00 00 00" value={numero} onChange={e => setNumero(e.target.value)} />
      </div>
      <button className="btn btn-primary" onClick={() => { if (numero) router.push("/verification"); }}>
        Valider →
      </button>
      <div className="row-btns">
        <button className="btn btn-secondary" onClick={() => router.push("/")}>← Retour</button>
        <button className="btn btn-secondary" onClick={() => router.push("/mot-de-passe-mail")}>Par mail ?</button>
      </div>
    </div>
  );
}