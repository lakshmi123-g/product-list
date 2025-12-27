import { useEffect, useMemo, useState } from "react";
import initialProducts from "./product.json";
import ProductList from "./components/productList";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import Pagination from "./components/Pagination";
import "./App.css";

const ITEMS_PER_PAGE = 2;

export default function App() {
  const [products, setProducts] = useState(initialProducts);
  const [view, setView] = useState("list");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedSearch(search.trim());
    setCurrentPage(1); 
  }, 500);

  return () => clearTimeout(timer);
}, [search]);


  const filteredProducts = useMemo(() => {
    return products.filter(p =>
      p.isActive &&
      p.name.toLowerCase().includes(
        debouncedSearch.toLowerCase()
      )
    );
  }, [products, debouncedSearch]);


  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSave = (product) => {
    if (product.id) {
      setProducts(products.map(p => p.id === product.id ? product : p));
    } else {
      setProducts([...products, { ...product, id: Date.now() }]);
    }
    setEditingProduct(null);
  };

  return (
    <div className="container">
      <h2>Product Management</h2>

      <div className="toolbar">
        <input
          placeholder="Search product..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <button onClick={() => setView(view === "list" ? "card" : "list")}>
          Toggle View
        </button>

        <button onClick={() => setEditingProduct({})}>
          Add Product
        </button>
      </div>

      {editingProduct && (
        <ProductForm
          product={editingProduct}
          onSave={handleSave}
          onCancel={() => setEditingProduct(null)}
        />
      )}

      {view === "list" ? (
        <ProductList
          products={paginatedProducts}
          onEdit={setEditingProduct}
        />
      ) : (
        <ProductCard
          products={paginatedProducts}
          onEdit={setEditingProduct}
        />
      )}

      <Pagination
        current={currentPage}
        total={totalPages}
        onChange={setCurrentPage}
      />
    </div>
  );
}
