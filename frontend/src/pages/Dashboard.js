import React, { useEffect, useState } from "react";
import axios from "axios";
import "./../styles/form.css";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [donations, setDonations] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    goalAmount: ""
  });

  const fetchDonations = async () => {
    const res = await axios.get("http://localhost:5000/api/donations");
    setDonations(res.data);
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/donations", {
        ...form,
        userId: user._id,
      });
      setForm({ title: "", description: "", goalAmount: "" });
      fetchDonations();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="form-container" style={{ width: "600px" }}>
      <h2>🌍 Online Donation and Fundraising Platform</h2>
      <p>Welcome, <b>{user?.full_name}</b></p>

      <hr />

      <h3>Create a New Campaign</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Campaign Title" value={form.title} onChange={handleChange} />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange}></textarea>
        <input type="number" name="goalAmount" placeholder="Goal Amount" value={form.goalAmount} onChange={handleChange} />
        <button type="submit">Create Campaign</button>
      </form>

      <hr />

      <h3>🌟 Active Campaigns</h3>
      {donations.length === 0 ? (
        <p>No campaigns yet.</p>
      ) : (
        donations.map((d, idx) => (
          <div key={idx} style={{ marginTop: "1rem", border: "1px solid #ddd", padding: "1rem", borderRadius: "10px" }}>
            <h4>{d.title}</h4>
            <p>{d.description}</p>
            <p>
              <b>Goal:</b> ₹{d.goalAmount} | <b>Collected:</b> ₹{d.collectedAmount}
            </p>
            <p><i>Created by {d.createdBy?.full_name}</i></p>
          </div>
        ))
      )}

      <button
        style={{ marginTop: "1rem", backgroundColor: "#e74c3c" }}
        onClick={() => {
          localStorage.removeItem("user");
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;

