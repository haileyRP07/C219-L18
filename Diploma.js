import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import "./diplomasInfo";

export default function Diplomas() {
  const [search, setSearch] = useState("");

  const filteredDiplomas = diplomasData.filter(diploma =>
    diploma.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Diplomas</h2>

      <input
        type="text"
        placeholder="Search diplomas..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {filteredDiplomas.length === 0 && (
        <p>not found.</p>
      )}

      <div style={styles.list}>
        {filteredDiplomas.map(diploma => (
          <div key={diploma.id} style={styles.card}>
            <h3>{diploma.name}</h3>
            <p>{diploma.description}</p>

            <Link to={diploma.id} style={styles.link}>
              View Modules:
            </Link>
          </div>
        ))}
      </div>

      <Outlet />
    </div>
  );
}

const styles = {
  search: {
    padding: "0.6rem",
    width: "100%",
    maxWidth: "400px",
    marginBottom: "1rem"
  },
  list: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "1rem"
  },
  card: {
    backgroundColor: "white",
    padding: "1rem",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  },
  link: {
    display: "inline-block",
    marginTop: "0.5rem",
    color: "#003366",
    fontWeight: "bold",
    textDecoration: "none"
  }
};
