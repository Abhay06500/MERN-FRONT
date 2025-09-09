import { useEffect, useState } from "react";
import "./Products.css";

export default function Products() {

  const [products, setProducts] = useState([]);
  const [shops, setShops] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", shopId: "" });
  const [editId, setEditId] = useState(null); // track product being edited
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetchProducts();
    fetchShops();
  }, []);

  //  Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  //  Fetch all shops
  const fetchShops = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/shops");
      const data = await res.json();
      setShops(data);
    } catch (err) {
      console.error("Error fetching shops:", err);
    }
  };

  //  Add a product
  const addProduct = async () => {
    if (!form.name.trim() || !form.price.trim() || !form.shopId.trim()) {
      setErrorMsg("⚠️ Please fill in all fields.");
      return;
    }

    setErrorMsg(""); // Clear error if inputs are valid

    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        setForm({ name: "", price: "", shopId: "" });
        fetchProducts();
      } else {
        setErrorMsg(data.msg || "Failed to add product");
      }
    } catch (err) {
      console.error("Error adding product:", err);
      setErrorMsg("Something went wrong. Please try again.");
    }
  };

  //  Update a product
  const updateProduct = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        setEditId(null);
        setForm({ name: "", price: "", shopId: "" });
        fetchProducts();
      } else {
        alert(data.msg || "Failed to update product");
      }
    } catch (err) {
      console.error("Error updating product:", err);
    }
  };

  return (
    <div className="products-container">
      <h2 className="products-title">Products</h2>

      {/* Add / Update Product Form */}
      <div className="product-form">
        <input
          className="product-input"
          value={form.name}
          placeholder="Product Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="product-input"
          value={form.price}
          placeholder="Price"
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <select
          className="product-select"
          value={form.shopId}
          onChange={(e) => setForm({ ...form, shopId: e.target.value })}
        >
          <option value="">Select Shop</option>
          {shops.map((s) => (
            <option key={s._id} value={s._id}>
              {s.name}
            </option>
          ))}
        </select>

        {editId ? (
          <button className="product-btn" onClick={() => updateProduct(editId)}>
            ✅ Update
          </button>
        ) : (
          <button className="product-btn" onClick={addProduct}>
            + Add
          </button>
        )}
      </div>
      {errorMsg && <p className="product-error">{errorMsg}</p>}

      {/* Product List */}

      <ul className="product-list">
        {products.map((p) => {
          const shopName = shops.find((s) => s._id === (p.shop?._id || p.shopId))?.name || "Unknown";
          return (
            <li className="product-card" key={p._id}>
              <h3>Product Name : {p.name}</h3>
              <p>Price : ₹{p.price}</p>
              <p>
                <span className="product-shop">Shop:</span> {shopName}
              </p>
              <button
                className="product-edit-btn"
                onClick={() => {
                  setEditId(p._id);
                  setForm({
                    name: p.name,
                    price: p.price,
                    shopId: p.shop?._id || p.shopId || "",
                  });
                }}
              >
                ✏️ Edit
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
