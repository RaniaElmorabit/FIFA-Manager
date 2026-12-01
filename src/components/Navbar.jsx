import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "12px 24px" }}>
      <div style={{ display: "flex", gap: "16px" }}>
        <Link to="/">FIFA Manager</Link>
        <Link to="/about">À propos</Link>
        <Link to="/leagues">Championnats</Link>
        <Link to="/clubs">Clubs</Link>
        <Link to="/matchs">Matchs</Link>
        <Link to="/players">Joueurs</Link>
      </div>

      <div>
        <Link to="/logout">Déconnexion</Link>
      </div>
    </nav>
  );
}