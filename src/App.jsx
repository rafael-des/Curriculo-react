export default function App() {
  const skills = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <div style={styles.container}>
      
      {/* LADO ESQUERDO */}
      <aside style={styles.sidebar}>
        <h1 style={styles.name}>Rafael Antonio</h1>
        <p>Desenvolvedor Front-end</p>

        <h3 style={styles.title}>Contato</h3>
        <p>Email: rafael@email.com</p>
        <p>Telefone: (31) 99999-9999</p>
        <p>Santa Luzia - MG</p>

        <h3 style={styles.title}>Habilidades</h3>
        <ul>
          {skills.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </aside>

      {/* LADO DIREITO */}
      <main style={styles.main}>
        <h2>Experiência</h2>
        <div style={styles.card}>
          <h3>Desenvolvedor Front-end</h3>
          <p>Empresa Exemplo - 2023</p>
          <p>Criação de sites com React</p>
        </div>

        <h2>Formação</h2>
        <div style={styles.card}>
          <p>Análise e Desenvolvimento de Sistemas</p>
        </div>
      </main>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Arial",
  },
  sidebar: {
    width: "30%",
    background: "#1e293b",
    color: "white",
    padding: "20px",
  },
  main: {
    width: "70%",
    padding: "20px",
    background: "#f1f5f9",
  },
  name: {
    marginBottom: "10px",
  },
  title: {
    marginTop: "20px",
  },
  card: {
    background: "white",
    padding: "15px",
    marginTop: "10px",
    borderRadius: "8px",
  },
};