import Image from "next/image";
import styles from "./PromoBanner.module.css";

export default function PromoBanner() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.bannerWrapper}>
          <Image
            src="/Banners/a6d0fc6ef5912480df37fe31e2727a0f.jpeg"
            alt="Oferta Especial Caseiro"
            fill
            style={{ objectFit: "cover" }}
            className={styles.image}
            quality={100}
          />
          {/* Overlay opcional se quiser texto por cima, mas deixarei limpo se for só banner visual */}
          <div className={styles.overlay}>
            {/* <h3 className={styles.promoTitle}>OFERTA DA SEMANA</h3>
            <p className={styles.promoText}>
              Não perca nossa promoção exclusiva!
            </p> */}
          </div>
        </div>
      </div>
    </section>
  );
}
