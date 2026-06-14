import styles from "./Roles.module.css";
import Image from "next/image";
import Link from "next/link";

export default function Roles() {
  return (
    <section id="roles" className={styles.roles}>
      <div className="mx-auto max-w-6xl px-6 relative z-10 w-full">
        
        {/* Title dengan Garis Bawah */}
        <div className={styles.titleWrapper}>
          <h2 className={styles.title}>Akses Sesuai Peran Anda</h2>
        </div>

        <div className={styles.contentWrapper}>
          {/* Ilustrasi Kiri */}
          <div className={styles.decorLeft}>
            <Image 
              src="/images/decor_roles1.png"
              alt="Decor Left" 
              width={140} 
              height={280} 
            />
          </div>

          {/* Cards Container */}
          <div className={styles.roleContainer}>
            
            {/* Card Penyelenggara */}
            <div className={styles.roleCard}>
              <div className={styles.roleHeader}>
                <Image src="/icons/icon_penyelenggara.png" alt="Penyelenggara" width={50} height={50} />
                <h3>Penyelenggara</h3>
              </div>
              <div className={styles.roleBody}>
                <p>Pilih Paket Event sesuai skala dan jumlah lomba Anda. Kelola penuh aturan, panduan, tahapan, hingga mengundang dewan juri secara langsung ke dalam sistem kami</p>
                <Link href="/register" className={styles.button}>Mulai</Link>
              </div>
            </div>

            {/* Card Juri */}
            <div className={styles.roleCard}>
              <div className={styles.roleHeader}>
                <Image src="/icons/icon_juri.png" alt="Juri" width={50} height={50} />
                <h3>Juri</h3>
              </div>
              <div className={styles.roleBody}>
                <p>Buat akun dan tunggu undangan resmi dari penyelenggara. Fokus berikan penilaian pada lomba yang ditugaskan kepada Anda melalui fitur borang digital yang praktis</p>
                <Link href="/register" className={styles.button}>Mulai</Link>
              </div>
            </div>

            {/* Card Peserta */}
            <div className={styles.roleCard}>
              <div className={styles.roleHeader}>
                <Image src="/icons/icon_peserta.png" alt="Peserta" width={50} height={50} />
                <h3>Peserta</h3>
              </div>
              <div className={styles.roleBody}>
                <p>Gunakan satu akun untuk mendaftar berbagai macam kompetisi. Ikuti beberapa event sekaligus, unggah hasil karya, dan pantau status kelolosan tim Anda dengan mudah</p>
                <Link href="/register" className={styles.button}>Mulai</Link>
              </div>
            </div>

          </div>

          {/* Ilustrasi Kanan */}
          <div className={styles.decorRight}>
            <Image 
              src="/images/decor_roles2.png" 
              alt="Decor Right" 
              width={160} 
              height={160} 
              style={{ width: "auto", height: "auto" }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}