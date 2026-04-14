import React, { useState, useEffect } from "react";
import "./App.css";

const API_URL = "/api/people";

function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({
    name: "",
    address: "",
    height_feet: "",
    height_inches: "",
    weight_lbs: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchPeople();
  }, []);

  async function fetchPeople() {
    const res = await fetch(API_URL);
    const data = await res.json();
    setPeople(data);
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    const totalInches =
      parseInt(form.height_feet || 0) * 12 + parseInt(form.height_inches || 0);

    if (!form.name || !form.address || totalInches <= 0 || !form.weight_lbs) {
      setMessage("Please fill in all fields.");
      return;
    }

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        address: form.address,
        height_inches: totalInches,
        weight_lbs: parseFloat(form.weight_lbs),
      }),
    });

    if (res.ok) {
      setForm({ name: "", address: "", height_feet: "", height_inches: "", weight_lbs: "" });
      setMessage("Person added successfully!");
      fetchPeople();
    } else {
      const err = await res.json();
      setMessage(err.error || "Something went wrong.");
    }
  }

  async function handleDelete(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchPeople();
  }

  function formatHeight(inches) {
    const ft = Math.floor(inches / 12);
    const inn = inches % 12;
    return `${ft}'${inn}"`;
  }

  return (
    <div className="app">
      <header>
        <h1>Test Pilot</h1>
        <p>Person Data Collection &amp; BMI Calculator</p>
      </header>

      <section className="form-section">
        <h2>Add Person</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input
              id="address"
              name="address"
              type="text"
              value={form.address}
              onChange={handleChange}
              placeholder="123 Main St, City, State 12345"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="height_feet">Height (ft)</label>
              <input
                id="height_feet"
                name="height_feet"
                type="number"
                min="0"
                max="8"
                value={form.height_feet}
                onChange={handleChange}
                placeholder="5"
              />
            </div>
            <div className="form-group">
              <label htmlFor="height_inches">Height (in)</label>
              <input
                id="height_inches"
                name="height_inches"
                type="number"
                min="0"
                max="11"
                value={form.height_inches}
                onChange={handleChange}
                placeholder="10"
              />
            </div>
            <div className="form-group">
              <label htmlFor="weight_lbs">Weight (lbs)</label>
              <input
                id="weight_lbs"
                name="weight_lbs"
                type="number"
                min="1"
                value={form.weight_lbs}
                onChange={handleChange}
                placeholder="170"
              />
            </div>
          </div>

          <button type="submit">Add Person</button>
        </form>
        {message && <p className="message">{message}</p>}
      </section>

      <section className="table-section">
        <h2>People ({people.length})</h2>
        {people.length === 0 ? (
          <p className="empty">No entries yet. Add someone above.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Address</th>
                <th>Height</th>
                <th>Weight</th>
                <th>BMI</th>
                <th>Category</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {people.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.address}</td>
                  <td>{formatHeight(p.height_inches)}</td>
                  <td>{p.weight_lbs} lbs</td>
                  <td>{p.bmi}</td>
                  <td>
                    <span className={`badge ${p.bmi_category.toLowerCase().replace(" ", "-")}`}>
                      {p.bmi_category}
                    </span>
                  </td>
                  <td>
                    <button className="delete-btn" onClick={() => handleDelete(p.id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default App;
