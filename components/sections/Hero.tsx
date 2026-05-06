import styles from "./Hero.module.css";
import Image from "next/image";

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background */}
      <div className={styles.heroBg}>
        <Image
          src="/images/alea_ecta_est.png"
          alt="bg"
          fill
          className={styles.bgImg}
        />
      </div>

      {/* Content */}
      <div className={styles.heroContent}>
        <div className={styles.heroText}>
          <h1>Satu Platform untuk Semua Kebutuhan Kompetisi</h1>

          <p>
            Platform digital terpadu untuk digitalisasi proses pendaftaran dan
            penjurian. Skalakan event Anda dengan sistem paket yang fleksibel dan
            transparan.
          </p>

          <div className={styles.heroButtons}>
            <button className={styles.btnPrimary}>
              Mulai Sekarang
            </button>

            <button className={styles.btnOutline}>
              Lihat Cara Kerja ↗
            </button>
          </div>
        </div>

        <div className={styles.heroImage}>
          <Image
            src="/images/vector1_landing.png"
            alt="vector"
            width={420}
            height={320}
          />
        </div>
      </div>
    </section>
  );
}