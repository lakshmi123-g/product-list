import { useState } from "react";

export default function ProductForm({ product, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: product.name || "",
    price: product.price || "",
    category: product.category || "",
    stock: product.stock || "",
    description: product.description || "",
    image: product.image || "https://via.placeholder.com/200",
    id: product.id
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const err = {};
    if (!form.name) err.name = "Name required";
    if (!form.price) err.price = "Price required";
    if (!form.category) err.category = "Category required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) onSave(form);
  };

  return (
    <div className="form">
      <input placeholder="Name" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />
      {errors.name && <span>{errors.name}</span>}

      <input type="number" placeholder="Price" value={form.price}
        onChange={e => setForm({ ...form, price: e.target.value })} />
      {errors.price && <span>{errors.price}</span>}

      <input placeholder="Category" value={form.category}
        onChange={e => setForm({ ...form, category: e.target.value })} />
      {errors.category && <span>{errors.category}</span>}

      <input type="number" placeholder="Stock" value={form.stock}
        onChange={e => setForm({ ...form, stock: e.target.value })} />

      <textarea placeholder="Description" value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })} />

      <button onClick={handleSubmit}>Save</button>
      <button onClick={onCancel}>Cancel</button>
    </div>
  );
}
