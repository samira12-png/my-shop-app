import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import './Shop.css';

export default function ShoppingCart() {

  const [cart, setCart] = useState([
  { id: 1, name: "Pizza", price: 8, qty: 2 },
  { id: 2, name: "Burger", price: 5, qty: 1 }
]);

  // state unique pour formulaire
  const [form, setForm] = useState({ name: "", price: "", qty: "" });
  // const [cart, setCart] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // update formulaire
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // reset form
  const resetForm = () => {
    setForm({ name: "", price: "", qty: "" });
    setEditingId(null);
  };

  // ajouter ou mettre à jour
  const saveProduct = () => {
    const { name, price, qty } = form;
    if (!name || !price || !qty) return alert("Remplissez tous les champs !");
    const newProduct = { id: editingId || Date.now(), name, price: parseFloat(price), qty: parseInt(qty) };

    if (editingId) {
      setCart(cart.map(p => p.id === editingId ? newProduct : p));
    } else {
      setCart([...cart, newProduct]);
    }
    resetForm();
  };

  // commencer édition
  const startEdit = (id) => {
    const item = cart.find(p => p.id === id);
    setForm({ name: item.name, price: item.price, qty: item.qty });
    setEditingId(id);
  };

  // supprimer
  const removeProduct = (id) => {
    setCart(cart.filter(p => p.id !== id));
  };

  // calcul total
  const total = cart.reduce((s, p) => s + p.price * p.qty, 0);

  return (
    <div className="container py-4">
      <h2 className="mb-3 text-center">🛒 Panier Optimisé</h2>

      {/* Formulaire */}
      <div className="d-flex gap-2 mb-3">
        <input
          name="name"
          type="text"
          placeholder="Nom"
          value={form.name}
          onChange={handleChange}
          className="form-control"
        />
        <input
          name="price"
          type="number"
          placeholder="Prix"
          value={form.price}
          onChange={handleChange}
          className="form-control"
        />
        <input
          name="qty"
          type="number"
          placeholder="Qté"
          value={form.qty}
          onChange={handleChange}
          className="form-control"
        />
        <button className={`btn ${editingId ? "btn-warning" : "btn-success"}`} onClick={saveProduct}>
          {editingId ? "✅ Update" : "➕ Ajouter"}
        </button>
      </div>

      {/* Tableau */}
      {cart.length > 0 ? (
        <table className="table table-striped text-center">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prix</th>
              <th>Qté</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cart.map(item => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.price} €</td>
                <td>{item.qty}</td>
                <td>{(item.price * item.qty).toFixed(2)} €</td>
                <td>
                  <button className="btn btn-sm btn-primary me-2" onClick={() => startEdit(item.id)}>✏️</button>
                  <button className="btn btn-sm btn-danger" onClick={() => removeProduct(item.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <p className="text-center">Aucun produit</p>}

      <h4 className="total text-end">💰 Total: {total.toFixed(2)} €</h4>
    </div>
  );
}
