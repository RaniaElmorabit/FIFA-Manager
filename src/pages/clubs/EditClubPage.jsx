import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { editClub } from "../../redux/actions/clubActions";

export default function EditClubPage() {
  const { id } = useParams();
  const club = useSelector((state) =>
    state.clubs.items.find((c) => String(c.id) === String(id))
  );

  const [name, setName] = useState(club ? club.name || "" : "");
  const [country, setCountry] = useState(club ? club.country || "" : "");
  const [city, setCity] = useState(club ? club.city || "" : "");
  const [abbreviation, setAbbreviation] = useState(
    club ? club.abbreviation || "" : ""
  );
  const [logo, setLogo] = useState(club ? club.logo || "" : "");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!club) {
    return (
      <div>
        <p>Club introuvable.</p>
        <Link to="/clubs">Retour aux clubs</Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      editClub({
        ...club,
        name,
        country,
        city,
        abbreviation,
        logo,
      })
    );

    navigate("/clubs");
  };

  return (
    <div>
      <h1>Modifier un club</h1>

      <Link to="/clubs">Retour aux clubs</Link>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nom du club : </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Pays : </label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Ville : </label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>

        <div>
          <label>Abréviation : </label>
          <input
            type="text"
            value={abbreviation}
            onChange={(e) => setAbbreviation(e.target.value)}
          />
        </div>

        <div>
          <label>Logo (URL) : </label>
          <input
            type="text"
            value={logo}
            onChange={(e) => setLogo(e.target.value)}
          />
        </div>

        <button type="submit">Enregistrer les modifications</button>
      </form>
    </div>
  );
}