import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <div className={styles.logo}>
          {/* Logo Placeholder ou Imagem Real */}
          <Link href="/">
            <div className={styles.logoPlaceholder}>
              <span className={styles.logoText}>Caseiro</span>
              <span className={styles.logoSub}>Sandwich</span>
            </div>
          </Link>
        </div>

        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li>
              <Link href="/">Início</Link>
            </li>
            <li>
              <Link href="/cardapio">Cardápio</Link>
            </li>
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link
            href="/cardapio"
            className="btn btn-outline"
            style={{ padding: "8px 24px", fontSize: "0.8rem" }}
          >
            Fazer Pedido
          </Link>
        </div>
      </div>
    </header>
  );
}
