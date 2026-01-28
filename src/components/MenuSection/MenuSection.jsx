"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./MenuSection.module.css";

export default function MenuSection() {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMenu() {
      try {
        const res = await fetch("/api/menu");
        const json = await res.json();
        if (json.success && json.data.categories) {
          setCategories(json.data.categories);
          // Define a primeira categoria como ativa por padrão
          if (json.data.categories.length > 0) {
            setActiveCategory(json.data.categories[0].id);
          }
        }
      } catch (error) {
        console.error("Erro:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchMenu();
  }, []);

  if (loading)
    return <div className={styles.loading}>Carregando cardápio...</div>;
  if (!categories.length) return null;

  // Filtra os itens da categoria ativa
  const currentCategory = categories.find((c) => c.id === activeCategory);
  const items = currentCategory ? currentCategory.items : [];

  return (
    <section id="menu-completo" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={`${styles.subtitle} font-script`}>
            Quality Food For You
          </span>
          <h2 className={styles.title}>Nossas Especialidades</h2>
          <p className={styles.intro}>
            Comida autêntica servida com ingredientes de alta qualidade.
          </p>
        </div>

        {/* Filtros de Categoria */}
        <div className={styles.tabs}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.tabButton} ${activeCategory === cat.id ? styles.active : ""}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Lista de Itens (Zig Zag) */}
        <div className={styles.list}>
          {items.map((item, index) => (
            <div
              key={item.id}
              className={`${styles.itemCard} ${index % 2 !== 0 ? styles.reverse : ""}`}
            >
              {/* Imagem */}
              <div className={styles.imageWrapper}>
                <Image
                  src={item.image || "/placeholder-food.png"} // Fallback se não tiver imagem
                  alt={item.name}
                  fill
                  style={{ objectFit: "cover" }}
                  className={styles.image}
                />
              </div>

              {/* Informações */}
              <div className={styles.infoWrapper}>
                <h3 className={styles.itemTitle}>{item.name}</h3>
                <p className={styles.itemDesc}>
                  {item.description ||
                    "Ingredientes selecionados para uma experiência única de sabor."}
                </p>
                <span className={styles.itemPrice}>
                  {item.price > 0
                    ? `R$ ${item.price.toFixed(2).replace(".", ",")}`
                    : "Consultar"}
                </span>
                <Link href={`/pedido/${item.id}`} className={styles.orderLabel}>
                  Peça Agora
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
