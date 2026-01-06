// frontend/src/App.tsx
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    axios.get('http://localhost:8000/api/hello/')
      .then(response => {
        setMessage(response.data.message);
      })
      .catch(error => {
        console.error("Erreur API:", error);
        setMessage("❌ Erreur de connexion");
      });
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>SBOM Platform – Test de connexion</h1>
      <p>{message || "Chargement..."}</p>
    </div>
  );
}

export default App;