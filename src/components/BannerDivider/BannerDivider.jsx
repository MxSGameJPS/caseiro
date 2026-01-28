import Image from "next/image";
import styles from "./BannerDivider.module.css";

export default function BannerDivider() {
  return (
    <section className={styles.bannerSection}>
      <div className={styles.imageWrapper}>
        <Image
          src="/Banners/21c4fdd297174fbb525afe6c91955da9IMG_3775.png"
          alt="Ambiente Caseiro Sandwich"
          fill
          style={{ objectFit: "cover" }}
          quality={100}
        />
        <div className={styles.overlay}></div>
      </div>
    </section>
  );
}
