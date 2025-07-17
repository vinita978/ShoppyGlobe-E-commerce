function NotFound() {
  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "80vh",
      textAlign: "center",
      color: "#333",
      fontFamily: "Arial, sans-serif",
    },
    heading: {
      fontSize: "4rem",
      marginBottom: "1rem",
      color: "#d9534f",
    },
    message: {
      fontSize: "1.5rem",
      marginBottom: "1rem",
    },
    homeLink: {
      textDecoration: "none",
      padding: "0.6rem 1.2rem",
      backgroundColor: "#007bff",
      color: "#fff",
      borderRadius: "5px",
      fontSize: "1rem",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>404</h1>
      <p style={styles.message}>Oops! Page not found.</p>
      <a href="/" style={styles.homeLink}>
        Go to Home
      </a>
    </div>
  );
}

export default NotFound;
