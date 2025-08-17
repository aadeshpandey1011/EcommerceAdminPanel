import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    stock: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      setMessage("Failed to load products");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdate = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/products/${editId}`, {
          ...form,
          price: parseFloat(form.price),
          stock: parseInt(form.stock),
        });
        setMessage("Product updated!");
      } else {
        await axios.post("http://localhost:5000/api/products", {
          ...form,
          price: parseFloat(form.price),
          stock: parseInt(form.stock),
        });
        setMessage("Product added successfully!");
      }
      setForm({ name: "", description: "", price: "", image: "", stock: "" });
      setEditId(null);
      fetchProducts();
    } catch (err) {
      setMessage("Failed to save product");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      setMessage("Product deleted");
      fetchProducts();
    } catch (err) {
      setMessage("Delete failed");
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      stock: product.stock,
    });
    setEditId(product._id);
  };

  const chartData = {
    labels: products.map((p) => p.name),
    datasets: [
      {
        label: "Stock",
        data: products.map((p) => p.stock),
        backgroundColor: "#007bff",
        borderRadius: 4,
      },
    ],
  };

  return (
    <div style={styles.container}>
      <h2>📦 Product Management</h2>

      <form onSubmit={handleAddOrUpdate} style={styles.form}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} style={styles.input} required />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} style={styles.input} />
        <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} style={styles.input} required />
        <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} style={styles.input} />
        <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleChange} style={styles.input} />
        <button type="submit" style={styles.button}>
          {editId ? "Update Product" : "Add Product"}
        </button>
      </form>

      {message && <p style={styles.message}>{message}</p>}

      <div style={styles.chartWrapper}>
        <h3>📊 Stock Overview</h3>
        <Bar data={chartData} />
      </div>

      <div style={styles.list}>
        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          products.map((product) => (
            <div key={product._id} style={styles.card}>
              <h4>{product.name}</h4>
              <p>💲 {product.price}</p>
              <p>🧾 {product.description}</p>
              <p>📦 Stock: {product.stock}</p>
              {product.image && (
                <img src={product.image} alt={product.name} width="180" style={styles.image} />
              )}
              <div style={styles.cardButtons}>
                <button onClick={() => handleEdit(product)} style={styles.edit}>
                  ✏️ Edit
                </button>
                <button onClick={() => handleDelete(product._id)} style={styles.delete}>
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div style={styles.links}>
        <Link to="/dashboard" style={styles.navButton}>⬅️ Back to Dashboard</Link>
        <Link to="/" style={styles.navButton}>🏠 Home</Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    marginTop: "30px",
    padding: "40px",
    // backgroundColor: "#1e1e2f",
    // backgroundColor: "#e3f2fd",
    backgroundColor:"#b0e0e6",
    // color: "white",
    color: "black",
    minHeight: "100vh",
  },
  form: {
    display: "inline-block",
    textAlign: "left",
    padding: "40px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    backgroundColor: "#ffffff",
    marginBottom: "40px",
    minWidth: "300px",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  message: {
    color: "#155724",
    backgroundColor: "#d4edda",
    padding: "10px",
    borderRadius: "5px",
    marginBottom: "15px",
    display: "inline-block",
  },
  chartWrapper: {
    backgroundColor: "#fff",
    padding: "40px",
    marginBottom: "40px",
    borderRadius: "8px",
    width: "80%",
    margin: "auto",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  list: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
    padding: "40px",
  },
  card: {
    border: "1px solid #ddd",
    padding: "20px",
    borderRadius: "8px",
    width: "240px",
    backgroundColor: "#ffffff",
    textAlign: "left",
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
  },
  cardButtons: {
    marginTop: "10px",
    display: "flex",
    justifyContent: "space-between",
  },
  delete: {
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "4px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  edit: {
    backgroundColor: "#ffc107",
    color: "black",
    border: "none",
    padding: "6px 10px",
    borderRadius: "4px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  image: {
    display: "block",
    marginTop: "10px",
    width: "100%",
    height: "auto",
    borderRadius: "6px",
  },
  links: {
    marginTop: "40px",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },
  navButton: {
    textDecoration: "none",
    padding: "12px 20px",
    backgroundColor: "#007bff",
    color: "#fff",
    borderRadius: "6px",
    fontWeight: "bold",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
  },
};

export default ProductPage;











