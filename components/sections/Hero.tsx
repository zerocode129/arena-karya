import styles from "./Hero.module.css";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background */}
      <div className={styles.heroBg}>
        <Image
          src="/images/alea_ecta_est.png"
          alt="bg"
          fill
          sizes="100vw"
          className={styles.bgImg}
        />
      </div>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-6 relative z-1 w-full">
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1>Satu Platform untuk Semua Kebutuhan Kompetisi</h1>

            <p>
              Platform digital terpadu untuk digitalisasi proses pendaftaran dan
              penjurian. Skalakan event Anda dengan sistem paket yang fleksibel dan
              transparan.
            </p>

            <div className={styles.heroButtons}>
              <Link href="/register" className={styles.btnPrimary}>
                Mulai Sekarang
              </Link>

              <a href="#roles" className={styles.btnOutline}>
                Lihat Cara Kerja ↗
              </a>
            </div>
          </div>

          <div className={styles.heroImage}>
            <Image
              src="/images/decor_hero.png"
              alt="vector"
              width={470}
              height={470}
            />
          </div>
        </div>
      </div>
    </section>
  );
}