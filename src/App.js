import React, { useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [trips, setTrips] = useState([]);
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [time, setTime] = useState("");

  const addUser = () => {
    if (!name) return;
    setUsers([...users, { id: Date.now(), name }]);
    setName("");
  };

  const addTrip = () => {
    if (!from || !to || !time) return;
    setTrips([...trips, { id: Date.now(), from, to, time }]);
    setFrom("");
    setTo("");
    setTime("");
  };

  const matchTrips = () => {
    const matches = [];
    for (let i = 0; i < trips.length; i++) {
      for (let j = i + 1; j < trips.length; j++) {
        if (trips[i].from === trips[j].from && trips[i].to === trips[j].to) {
          matches.push([trips[i], trips[j]]);
        }
      }
    }
    return matches;
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Carpooling Community</h1>
      <div>
        <h3>Aggiungi Utente</h3>
        <input
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={addUser}>Aggiungi</button>
      </div>

      <div style={{ marginTop: "1rem" }}>
        <h3>Aggiungi Viaggio</h3>
        <input
          placeholder="Partenza"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />
        <input
          placeholder="Arrivo"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <button onClick={addTrip}>Aggiungi Viaggio</button>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <h3>Match trovati</h3>
        {matchTrips().map((pair, index) => (
          <div key={index}>
            {pair[0].from} → {pair[0].to} | {pair[0].time} ✨ {pair[1].time}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
