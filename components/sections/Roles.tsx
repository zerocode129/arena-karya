import styles from "./Roles.module.css";

export default function Roles() {
  return (
    <section className={styles.roles}>
      <h2>Akses Sesuai Peran Anda</h2>

      <div className={styles.roleContainer}>
        <div className={styles.roleCard}>
          <div className={styles.roleHeader}>Penyelenggara</div>
          <p>Pilih Paket Event sesuai skala dan jumlah lomba Anda. Kelola penuh aturan, panduan, tahapan, hingga mengundang dewan juri secara langsung ke dalam sistem kami</p>
          <button className={styles.button}>Mulai</button>
        </div>

        <div className={styles.roleCard}>
          <div className={styles.roleHeader}>Juri</div>
          <p>Buat akun dan tunggu undangan resmi dari penyelenggara. Fokus berikan penilaian pada lomba yang ditugaskan kepada Anda melalui fitur borang digital yang praktis</p>
          <button className={styles.button}>Mulai</button>
        </div>

        <div className={styles.roleCard}>
          <div className={styles.roleHeader}>Peserta</div>
          <p>Gunakan satu akun untuk mendaftar berbagai macam kompetisi. Ikuti beberapa event sekaligus, unggah hasil karya, dan pantau status kelolosan tim Anda dengan mudah</p>
          <button className={styles.button}>Mulai</button>
        </div>
      </div>
    </section>
  );
}