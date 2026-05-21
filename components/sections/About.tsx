import styles from "./About.module.css";
import Image from "next/image";

export default function About() {
  return (
    <section className={styles.about}>
      {/* Background Biru */}
      <div className={styles.aboutBgRight}></div>

      {/* Kontainer Konten */}
      <div className="mx-auto max-w-6xl px-6 w-full flex items-center relative z-10">
        
        <div className={styles.aboutLeft}>
          <Image
            src="/images/arena_karya_question.png"
            alt="logo"
            width={500}
            height={200}
          />
        </div>

        <div className={styles.aboutRightText}>
          <h2>Apa itu ARENA KARYA?</h2>
          <p>
            Arena Karya adalah platform manajemen kompetisi terpadu berkonsep Software as a Service (SaaS) yang mendigitalisasi seluruh alur perlombaan.
            Mulai dari pendaftaran multi event, pengumpulan karya (proposal hingga video), hingga proses penjurian dan rekapitulasi nilai, semuanya dikelola dalam satu ekosistem digital yang efisien dan transparan.
          </p>
        </div>

      </div>
    </section>
  );
}