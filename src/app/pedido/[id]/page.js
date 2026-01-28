"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import styles from "./Pedido.module.css";

export default function PedidoPage() {
  const params = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0); // Simulando carrinho

  useEffect(() => {
    async function fetchProduct() {
      if (!params.id) return;
      try {
        const res = await fetch(`/api/product/${params.id}`);
        const json = await res.json();
        if (json.success) {
          setData(json.data);
        }
      } catch (error) {
        console.error("Erro ao carregar produto:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [params.id]);

  if (loading) {
    return (
      <main className={styles.loadingScreen}>
        <Header />
        <div style={{ marginTop: "150px" }}>Carregando delícias...</div>
      </main>
    );
  }

  if (!data || !data.product) {
    return (
      <main className={styles.loadingScreen}>
        <Header />
        <div style={{ marginTop: "150px" }}>Produto não encontrado.</div>
        <Link
          href="/cardapio"
          className="btn btn-primary"
          style={{ marginTop: "20px" }}
        >
          Voltar ao Cardápio
        </Link>
      </main>
    );
  }

  const { product, suggestions } = data;

  const handleAddToCart = () => {
    alert(`Adicionado: ${quantity}x ${product.name}`);
    setCartCount((prev) => prev + 1);
  };

  return (
    <main className={styles.main}>
      <Header />

      <div className={`container ${styles.container}`}>
        {/* Coluna da Esquerda: Imagem */}
        <div className={styles.imageCol}>
          <div className={styles.imageWrapper}>
            <Image
              src={product.image || "/placeholder-food.png"}
              alt={product.name}
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
        </div>

        {/* Coluna da Direita: Detalhes */}
        <div className={styles.detailsCol}>
          <Link href="/cardapio" className={styles.backLink}>
            ← Voltar ao cardápio
          </Link>

          <h1 className={styles.title}>{product.name}</h1>
          <p className={styles.description}>
            {product.description ||
              "Uma explosão de sabor preparada especialmente para você."}
          </p>

          <div className={styles.priceRow}>
            <span className={styles.price}>
              R${" "}
              {product.price > 0
                ? product.price.toFixed(2).replace(".", ",")
                : "A consultar"}
            </span>

            <div className={styles.quantityControl}>
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                -
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
          </div>

          <button className={styles.addButton} onClick={handleAddToCart}>
            ADICIONAR AO PEDIDO • R${" "}
            {(product.price * quantity).toFixed(2).replace(".", ",")}
          </button>

          {/* Sugestões (Cross-Sell) */}
          <div className={styles.upsellSection}>
            <h3 className={styles.upsellTitle}>Fica ainda melhor com:</h3>

            <div className={styles.upsellGrid}>
              {/* Bebidas */}
              {suggestions.drinks.slice(0, 2).map((drink) => (
                <div key={drink.id} className={styles.upsellItem}>
                  <div className={styles.upsellThumb}>
                    <Image
                      src={drink.image || "/placeholder-food.png"}
                      alt={drink.name}
                      width={60}
                      height={60}
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className={styles.upsellInfo}>
                    <span className={styles.upsellName}>{drink.name}</span>
                    <button className={styles.upsellAdd}>+ Adicionar</button>
                  </div>
                </div>
              ))}

              {/* Outro Lanche (se houver) */}
              {suggestions.snacks.length > 0 && (
                <div className={styles.upsellItem}>
                  <div className={styles.upsellThumb}>
                    <Image
                      src={
                        suggestions.snacks[0].image || "/placeholder-food.png"
                      }
                      alt={suggestions.snacks[0].name}
                      width={60}
                      height={60}
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className={styles.upsellInfo}>
                    <span className={styles.upsellName}>
                      Experimente também: {suggestions.snacks[0].name}
                    </span>
                    <Link
                      href={`/pedido/${suggestions.snacks[0].id}`}
                      className={styles.upsellLink}
                    >
                      Ver →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
