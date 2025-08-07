import React, { useState } from "react";

// Einfaches Frontend: Input-Feld, Button, Ausgabe des Backends
function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("/api/process", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ input }),
    });
    const data = await response.json();
    setResult(data.result);
  };

  return (
    <div style={{ padding: 32 }}>
      <h2>Text an Backend schicken</h2>
      <form onSubmit={handleSubmit}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Eingabe..." />
        <button type="submit">Absenden</button>
      </form>
      {result && (
        <div style={{ marginTop: 16 }}>
          <strong>Antwort vom Backend:</strong> {result}
        </div>
      )}
    </div>
  );
}

export default App;
