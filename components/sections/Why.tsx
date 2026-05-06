import styles from "./Why.module.css";
import Image from "next/image";

export default function Why() {
  const items = [
    {
      icon: "/logo/master_plan_integrate.png",
      title: "Identitas Terpadu",
      desc: "Tidak perlu registrasi ulang dari nol untuk event yang berbeda",
    },
    {
      icon: "/logo/calculator_simple.png",
      title: "Kalkulasi Nilai Otomatis",
      desc: "Akumulasi nilai juri dan penentuan juara diproses real time dan transparan",
    },
    {
      icon: "/logo/medal_1.png",
      title: "Tahapan Lomba Kustom",
      desc: "Mendukung format penilaian dinamis (Proposal, Poster, Prototype, hingga Video)",
    },
  ];

  return (
    <section className={styles.why}>
      <h2 className={styles.title}>Kenapa ARENA KARYA?</h2>

      <div className={styles.container}>
        {items.map((item, index) => (
          <div className={styles.card} key={index}>
            
            {/* Icon */}
            <div className={styles.iconWrapper}>
              <Image src={item.icon} alt={item.title} width={50} height={50} />
            </div>

            {/* Blue Box */}
            <div className={styles.blueBox}></div>

            {/* Text */}
            <div className={styles.text}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}