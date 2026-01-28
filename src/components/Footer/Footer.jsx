import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footerSection}>
      {/* Background Image com Overlay */}
      <div className={styles.bgWrapper}>
        <Image
          src="/image.png"
          alt="Caseiro Background Footer"
          fill
          style={{ objectFit: "cover" }}
          quality={100}
        />
        <div className={styles.overlay}></div>
      </div>

      <div className={`container ${styles.content}`}>
        <h2 className={styles.title}>
          ESTAMOS PRONTOS PARA LHE PROPORCIONAR
          <br />A MELHOR EXPERIÊNCIA GASTRONÔMICA
        </h2>

        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.icon}>📍</span>
            <p>
              AV 25 DE JULHO, 81 - Centro
              <br />
              Dois Irmãos - RS
            </p>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.icon}>📞</span>
            <p>
              Ligue para nós:
              <br />
              (51) 9654-92447
            </p>
          </div>
        </div>

        <a href="/cardapio" className={styles.reserveButton}>
          FAZER RESERVA / PEDIDO
        </a>

        {/* Logo Final */}
        <div className={styles.footerBrand}>
          <div className={styles.logoCircle}>
            <span className={styles.logoText}>Caseiro</span>
          </div>

          <div className={styles.socialLinks}>
            <a
              href="https://www.instagram.com/caseirosandwich/"
              target="_blank"
              rel="noopener noreferrer"
            >
              INSTAGRAM
            </a>
            <a
              href="https://www.facebook.com/caseirosandwich/"
              target="_blank"
              rel="noopener noreferrer"
            >
              FACEBOOK
            </a>
            <a
              href="https://wa.me/5551965492447"
              target="_blank"
              rel="noopener noreferrer"
            >
              WHATSAPP
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
