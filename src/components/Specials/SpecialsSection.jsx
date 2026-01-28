"use client";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import styles from "./Specials.module.css";

export default function SpecialsSection() {
  const [specials, setSpecials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMenu() {
      try {
        const res = await fetch("/api/menu");
        const json = await res.json();

        if (json.success && json.data.categories) {
          // Lógica para pegar "Especiais":
          // Vamos tentar achar categorias de burguers ou combos
          const categoriesOfInterest = [
            "Sandwich irresistível",
            "Burger Grelhado",
            "Combos",
          ];

          let selectedProducts = [];

          // Tenta pegar 1 produto de cada categoria de interesse para variar
          json.data.categories.forEach((cat) => {
            if (
              categoriesOfInterest.some((interest) =>
                cat.name.includes(interest),
              )
            ) {
              if (cat.items.length > 0) {
                // Pega o primeiro item da categoria que tenha imagem
                const itemWithImage =
                  cat.items.find((i) => i.image) || cat.items[0];
                selectedProducts.push(itemWithImage);
              }
            }
          });

          // Se não achou o suficiente, pega os 3 primeiros da primeira categoria que tiver itens
          if (selectedProducts.length < 3) {
            const firstCat = json.data.categories.find(
              (c) => c.items.length >= 3,
            );
            if (firstCat) {
              selectedProducts = firstCat.items.slice(0, 3);
            }
          }

          // Limita a 3 itens para o layout de 3 colunas
          setSpecials(selectedProducts.slice(0, 3));
        }
      } catch (error) {
        console.error("Erro ao carregar menu:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMenu();
  }, []);

  if (loading) return null; // Ou um skeleton loading
  if (specials.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={`${styles.subtitle} font-script`}>
            Cardápio Especial
          </span>
          <h2 className={styles.title}>Destaques da Casa</h2>
          <p className={styles.intro}>
            Separamos nossas criações mais pedidas. A combinação perfeita de
            sabor e tradição.
          </p>
        </div>

        <div className={styles.grid}>
          {specials.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
