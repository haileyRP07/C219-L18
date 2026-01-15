import { useParams, useNavigate } from "react-router-dom";
import { diplomasData } from "../data/diplomasData";

export default function ModuleDetails() {
  const { diplomaId, moduleId } = useParams();
  const navigate = useNavigate();

  const diploma = diplomasData.find(
    (d) => d.id === diplomaId
  );

  const module = diploma?.modules.find(
    (m) => m.id === moduleId
  );

  if (!diploma || !module) {
    return <p>not found.</p>;
  }

  return (
    <div style={styles.card}>
      <h4>{module.title}</h4>
      <p>{module.details}</p>

      <button
        style={styles.button}
        onClick={() => navigate("/register")}
      >
        Register
      </button>
    </div>
  );
}

const styles = {
  card: {
    marginTop: "1rem",
    padding: "1rem",
    backgroundColor: "#4ec13f",
    borderRadius: "6px",
    borderLeft: "5px solid #000000"
  },
  button: {
    marginTop: "1rem",
    padding: "0.6rem 1rem",
    backgroundColor: "#003366",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  }
};