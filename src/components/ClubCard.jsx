import { Link } from "react-router-dom";

export default function ClubCard({ club }) {
  return (
    <div>
      {club.logo && (
        <img
          src={club.logo}
          alt={club.name}
          width="60"
          height="60"
        />
      )}
      <h3>{club.name}</h3>
      {club.country && <p>Pays : {club.country}</p>}
      <Link to={`/clubs/${club.id}`}>Détail</Link>{" "}
      <Link to={`/clubs/${club.id}/edit`}>Modifier</Link>
    </div>
  );
}