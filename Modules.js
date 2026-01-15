import { Link, Outlet, useParams } from "react-router-dom";
import "./diplomasInfo";

export default function Modules() {
  const { diplomaId } = useParams();

  const diploma = diplomasData.find(
    (d) => d.id === diplomaId
  );

  if (!diploma) {
    return <p>not found</p>;
  }

  return (
    <div style={styles.container}>
      <h3>{diploma.name}</h3>
      <p>{diploma.description}</p>

      <h4>Modules</h4>

      <ul style={styles.list}>
        {diploma.modules.map((module) => (
          <li key={module.id} style={styles.item}>
            <Link to={module.id} style={styles.link}>
              {module.title}
            </Link>
          </li>
        ))}
      </ul>
      <Outlet />
    </div>
  );
}

const styles = {
  container: {
    marginTop: "1.5rem",
    padding: "1rem",
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
  },
  list: {
    paddingLeft: "1.2rem"
  },
  item: {
    marginBottom: "0.5rem"
  },
  link: {
    color: "#003366",
    textDecoration: "none",
    fontWeight: "bold"
  }
};
