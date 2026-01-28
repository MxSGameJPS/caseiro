import Link from "next/link";
import styles from "./DashboardLayout.module.css";

export default function DashboardLayout({ children }) {
  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <span className={styles.brandIcon}>🔥</span>
        </div>

        <nav className={styles.nav}>
          <Link
            href="/admin/dashboard"
            className={`${styles.navItem} ${styles.active}`}
          >
            <span className={styles.icon}>🏠</span>
          </Link>
          <div className={styles.navItem}>
            <span className={styles.icon}>🍔</span>
            <span className={styles.tooltip}>Produtos</span>
          </div>
          <div className={styles.navItem}>
            <span className={styles.icon}>📊</span>
            <span className={styles.tooltip}>Relatórios</span>
          </div>
          <div className={styles.navItem}>
            <span className={styles.icon}>⚙️</span>
            <span className={styles.tooltip}>Configurações</span>
          </div>
        </nav>

        <div className={styles.logout}>
          <Link href="/admin/login" className={styles.navItem}>
            <span className={styles.icon}>🚪</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className={styles.main}>{children}</main>
    </div>
  );
}
