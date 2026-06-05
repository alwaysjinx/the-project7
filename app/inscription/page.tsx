"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Inscription() {
  const router = useRouter();
  const [form, setForm] = useState({ nom: "", prenom: "", login: "", mot_de_passe: "", whatsapp: "", mail: "" });
  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit() {
    setLoading(true);
    setErreur("");

    const res = await fetch("/api/inscription", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();

    if (data.success) {
      localStorage.setItem("user", JSON.stringify({ id: data.id, mail: form.mail, whatsapp: form.whatsapp }));

      await fetch("/api/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mail: form.mail, whatsapp: form.whatsapp, user_id: data.id }),
      });

      router.push("/verification");
    } else {
      setErreur("Erreur lors de l'inscription");
    }
    setLoading(false);
  }

  return (
    <div className="card">
      <div className="badge">✨ Nouveau compte</div>
      <h1>Inscription</h1>
      <p className="subtitle">Créez votre compte</p>
      <div className="field"><label>Nom</label><input name="nom" placeholder="Votre nom" onChange={handleChange} /></div>
      <div className="field"><label>Prénom</label><input name="prenom" placeholder="Votre prénom" onChange={handleChange} /></div>
      <div className="field"><label>Login</label><input name="login" placeholder="Votre login" onChange={handleChange} /></div>
      <div className="field"><label>Mot de passe</label><input name="mot_de_passe" type="password" placeholder="••••••••" onChange={handleChange} /></div>
      <div className="field"><label>Numéro WhatsApp</label><input name="whatsapp" placeholder="+229 00 00 00 00" onChange={handleChange} /></div>
      <div className="field"><label>Adresse Mail</label><input name="mail" type="email" placeholder="vous@mail.com" onChange={handleChange} /></div>
      {erreur && <p style={{ color: "red", fontSize: "0.85rem", marginTop: "0.5rem" }}>{erreur}</p>}
      <div className="row-btns">
        <button className="btn btn-secondary" onClick={() => router.push("/")}>← Retour</button>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? "Inscription..." : "Valider →"}
        </button>
      </div>
    </div>
  );
}