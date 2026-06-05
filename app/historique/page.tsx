"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Historique() {
  const router = useRouter();
  const [historique, setHistorique] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!user.id) { router.push("/"); return; }

    fetch(`/api/historique?user_id=${user.id}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setHistorique(data.data);
      });
  }, []);

  return (
    <div className="card" style={{ maxWidth: "600px" }}>
      <div className="badge">📋 Historique</div>
      <h1>Historique</h1>
      <p className="subtitle">Vos dernières connexions</p>
      <table style={{ marginBottom: "1.5rem" }}>
        <thead>
          <tr><th>Id</th><th>Adresse IP</th><th>Date</th><th>Heure</th></tr>
        </thead>
        <tbody>
          {historique.map((row: any) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.adresse_ip}</td>
              <td>{row.date}</td>
              <td>{row.heure}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className="btn btn-secondary" onClick={() => router.push("/plateforme")}>← Retour</button>
    </div>
  );
}