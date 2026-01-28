import Link from "next/link";
import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background Image com Overlay */}
      <div className={styles.bgWrapper}>
        <Image
          src="/image.png"
          alt="Caseiro Sandwich - Background"
          fill
          priority
          style={{ objectFit: "cover" }}
          quality={200}
        />
        <div className={styles.overlay}></div>
      </div>

      <div className={`container ${styles.content}`}>
        <span className={`${styles.preTitle} font-script`}>
          O melhor sabor da cidade
        </span>

        <h1 className={styles.title}>
          DESCUBRA O <span style={{ color: "var(--accent)" }}>VERDADEIRO</span>
          <br />
          SABOR ARTESANAL
        </h1>

        <p className={styles.subtitle}>
          Ingredientes selecionados, receitas exclusivas e aquele toque caseiro
          que você ama.
        </p>

        <Link href="/cardapio" className="btn btn-primary">
          VER O CARDÁPIO
        </Link>
      </div>
    </section>
  );
}
