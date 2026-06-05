"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [login, setLogin] = useState("");
  const [mdp, setMdp] = useState("");
  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setLoading(true);
    setErreur("");

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ login, mot_de_passe: mdp }),
    });
    const data = await res.json();

    if (data.success) {
      localStorage.setItem("user", JSON.stringify(data.user));

      await fetch("/api/historique", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: data.user.id, adresse_ip: "127.0.0.1" }),
      });

      await fetch("/api/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mail: data.user.mail,
          whatsapp: data.user.whatsapp,
          user_id: data.user.id
        }),
      });

      router.push("/verification");
    } else {
      setErreur("Login ou mot de passe incorrect");
    }
    setLoading(false);
  }

  return (
    <div className="card">
      <div className="badge">🔐 Sécurisé</div>
      <h1>Authentification</h1>
      <p className="subtitle">Connectez-vous à votre espace</p>
      <div className="field">
        <label>Login</label>
        <input type="text" placeholder="Votre identifiant" value={login} onChange={e => setLogin(e.target.value)} />
      </div>
      <div className="field">
        <label>Mot de passe</label>
        <input type="password" placeholder="••••••••" value={mdp} onChange={e => setMdp(e.target.value)} />
      </div>
      {erreur && <p style={{ color: "red", fontSize: "0.85rem", marginTop: "0.5rem" }}>{erreur}</p>}
      <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
        {loading ? "Connexion..." : "Se connecter →"}
      </button>
      <hr className="divider" />
      <div className="links">
        <Link href="/inscription">Pas de compte ? S'inscrire</Link><br /><br />
        <Link href="/mot-de-passe-whatsapp">Mot de passe oublié ?</Link>
      </div>
    </div>
  );
}