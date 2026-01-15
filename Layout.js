import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>Course Enrolment</h1>

        <nav style={styles.nav}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/diplomas" style={styles.link}>Diplomas</Link>
          <Link to="/register" style={styles.link}>Register</Link>
          <Link to="/faq" style={styles.link}>FAQ</Link>
        </nav>
      </header>

      <main style={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column"
  },
  header: {
    backgroundColor: "#44ac30",
    color: "white",
    padding: "1rem"
  },
  nav: {
    display: "flex",
    gap: "1rem",
    marginTop: "0.5rem",
    flexWrap: "wrap"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold"
  },
  main: {
    flex: 1,
    padding: "1.5rem",
    backgroundColor: "#f5f7fa"
  }
};
