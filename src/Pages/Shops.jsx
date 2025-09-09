import { useEffect, useState } from "react";
import "./Shops.css";

export default function Shops() {
  const [shops, setShops] = useState([]);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [editId, setEditId] = useState(null); // track which shop is being edited
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetchShops();
  }, []);

  // Fetch all shops
  const fetchShops = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/shops");
      const data = await res.json();
      if (res.ok) setShops(data);
      else alert(data.msg || "Failed to fetch shops");
    } catch (err) {
      console.error("Error fetching shops:", err);
    }
  };

  //  Add a new shop
  // const addShop = async () => {
  //   try {
  //     const res = await fetch("http://localhost:5000/api/shops", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ name, location }),
  //     });

  //     const data = await res.json();
  //     if (res.ok) {
  //       setName("");
  //       setLocation("");
  //       fetchShops();
  //     } else {
  //       alert(data.msg || "Failed to add shop");
  //     }
  //   } catch (err) {
  //     console.error("Error adding shop:", err);
  //   }
  // };
  const addShop = async () => {
    if (!name.trim() || !location.trim()) {
      setErrorMsg("⚠️ Please fill in both Shop Name and Location.");
      return;
    }

    setErrorMsg(""); // Clear error if inputs are valid

    try {
      const res = await fetch("http://localhost:5000/api/shops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, location }),
      });

      const data = await res.json();
      if (res.ok) {
        setName("");
        setLocation("");
        fetchShops();
      } else {
        setErrorMsg(data.msg || "Failed to add shop");
      }
    } catch (err) {
      console.error("Error adding shop:", err);
      setErrorMsg("Something went wrong. Please try again.");
    }
  };

  // Update a shop
  const updateShop = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/shops/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, location }),
      });

      const data = await res.json();
      if (res.ok) {
        setEditId(null);
        setName("");
        setLocation("");
        fetchShops();
      } else {
        alert(data.msg || "Failed to update shop");
      }
    } catch (err) {
      console.error("Error updating shop:", err);
    }
  };

  return (
    <div className="shops-container">
      <h2 className="shops-title">Shops</h2>

      {/* Add Shop Form */}
      <div className="shop-form">
        <input
          className="shop-input"
          value={name}
          placeholder="Shop Name"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="shop-input"
          value={location}
          placeholder="Location"
          onChange={(e) => setLocation(e.target.value)}
        />
        {editId ? (
          <button className="shop-btn" onClick={() => updateShop(editId)}>
            ✅ Update
          </button>
        ) : (
          <button className="shop-btn" onClick={addShop}>
            + Add Shop
          </button>
        )}
      </div>
      {errorMsg && <p className="shop-error">{errorMsg}</p>}

      {/* List Shops */}
      <ul className="shop-list">
        {shops.map((s) => (
          <li className="shop-card" key={s._id}>
            <h3>Shop Name : {s.name}</h3>
            <p>Location : {s.location}</p>
            <button
              className="shop-edit-btn"
              onClick={() => {
                setEditId(s._id);
                setName(s.name);
                setLocation(s.location);
              }}
            >
              ✏️ Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
