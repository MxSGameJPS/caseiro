import Image from "next/image";
import Link from "next/link";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  // Fallback se não tiver imagem: placeholder
  const imageSrc = product.image || "/placeholder-food.png";

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          style={{ objectFit: "cover" }}
          className={styles.image}
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{product.name}</h3>
        <p className={styles.description}>
          {product.description ||
            "Uma deliciosa opção feita com ingredientes selecionados especialmente para você."}
        </p>

        {/* Avaliação Fake para Estética (ou real se tivermos dados) */}
        <div className={styles.stars}>★★★★★</div>

        <div className={styles.footer}>
          <span className={styles.price}>
            {product.price > 0
              ? `R$ ${product.price.toFixed(2).replace(".", ",")}`
              : "A partir de R$ 20,00"}
          </span>
          <Link href={`/pedido/${product.id}`} className={styles.orderButton}>
            PEDIR AGORA
          </Link>
        </div>
      </div>
    </div>
  );
}
