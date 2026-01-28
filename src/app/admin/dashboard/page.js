"use client";
import { useState, useEffect } from "react";
import styles from "./Dashboard.module.css";
import ProductModal from "../components/ProductModal";

export default function DashboardPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Fetch Inicial
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/menu");
      const json = await res.json();
      if (json.success) {
        setCategories(json.data.categories);
        // Mantém categoria selecionada ou pega a primeira
        if (!selectedCategory && json.data.categories.length > 0) {
          setSelectedCategory(json.data.categories[0].id);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (id) => {
    if (
      !confirm(
        "Tem certeza que deseja remover este item? Esta ação altera o JSON local.",
      )
    )
      return;

    try {
      const res = await fetch("/api/admin/products", {
        method: "DELETE",
        body: JSON.stringify({ id }),
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        alert("Item removido!");
        fetchData(); // Recarrega dados
      } else {
        alert("Erro ao remover");
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleSave = async (payload) => {
    const method = editingItem ? "PUT" : "POST";

    try {
      const res = await fetch("/api/admin/products", {
        method,
        body: JSON.stringify(payload),
        headers: { "Content-Type": "application/json" },
      });
      const json = await res.json();

      if (json.success) {
        alert(editingItem ? "Item atualizado!" : "Item criado!");
        setIsModalOpen(false);
        fetchData();
      } else {
        alert("Erro: " + json.error);
      }
    } catch (e) {
      console.error(e);
      alert("Erro na comunicação com servidor");
    }
  };

  // Filtra itens
  const currentItems = selectedCategory
    ? categories.find((c) => c.id === selectedCategory)?.items || []
    : [];

  return (
    <div className={styles.container}>
      {/* Header do Dashboard */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Caseiro Resto</h1>
          <p className={styles.date}>
            {new Date().toLocaleDateString("pt-BR", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div className={styles.searchBar}>
          <input type="text" placeholder="Buscar prato..." />
        </div>
      </div>

      {/* Categorias (Tabs) */}
      <div className={styles.tabs}>
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`${styles.tab} ${selectedCategory === cat.id ? styles.activeTab : ""}`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className={styles.headerSection}>
        <h2>Escolha os Pratos</h2>
        <button className={styles.addButton} onClick={handleAddNew}>
          + Adicionar Novo
        </button>
      </div>

      {/* Grid de Produtos */}
      <div className={styles.grid}>
        {/* Card de Adicionar (Estilo Tracejado) */}
        <div
          className={`${styles.card} ${styles.addCard}`}
          onClick={handleAddNew}
        >
          <span className={styles.plusIcon}>+</span>
          <p>Adicionar Novo Prato</p>
        </div>

        {loading ? (
          <p>Carregando...</p>
        ) : (
          currentItems.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.cardImage}>
                <img
                  src={item.image || "/placeholder-food.png"}
                  alt={item.name}
                />
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{item.name}</h3>
                <p className={styles.cardPrice}>
                  R$ {item.price ? item.price.toFixed(2) : "0.00"}
                </p>
                <p className={styles.cardInfo}>
                  {categories.find((c) => c.id === selectedCategory)?.name}
                </p>
              </div>
              <div className={styles.cardActions}>
                <button
                  className={styles.editBtn}
                  onClick={() => handleEdit(item)}
                >
                  ✏️ Editar
                </button>
                <button
                  className={styles.deleteBtn}
                  onClick={() => handleDelete(item.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal - Renderizado Condicionalmente */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={editingItem}
        onSave={handleSave}
        categories={categories}
      />
    </div>
  );
}
