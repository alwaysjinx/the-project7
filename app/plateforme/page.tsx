"use client";
import { useRouter } from "next/navigation";

export default function Plateforme() {
  const router = useRouter();

  return (
    <div className="card">
      <div className="badge">✅ Connecté</div>
      <h1>Plateforme</h1>
      <p className="subtitle">Bienvenue sur votre espace sécurisé</p>
      <div style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "1.5rem", textAlign: "center", margin: "1.5rem 0", color: "var(--muted)" }}>
        Votre contenu apparaîtra ici
      </div>
      <button className="btn btn-primary" onClick={() => router.push("/historique")}>
        Voir l'historique →
      </button>
      <button className="btn btn-secondary" onClick={() => router.push("/")}>
        ← Déconnexion
      </button>
    </div>
  );
}