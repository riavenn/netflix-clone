import styles from "./Main.module.css";
import { BiChevronRight } from "react-icons/bi";

function Main() {
  return (
    <div className={styles.mainContent}>
      <h1 className={styles.title}>Sınırsız film, dizi ve çok daha fazlası</h1>
      <p className={styles.description}>
        189.99 TL ile başlayan fiyatlarla. İstediğiniz zaman iptal <br />
        edebilirsiniz.
      </p>
      <p className={styles.description2}>
        İzlemeye hazır mısınız? Üye olmak ya da hesabınıza tekrar ulaşmak için
        tek yapmanız gereken e-posta adresinizi girmek.
      </p>
      <div className={styles.mainButton}>
        <input
          type="text"
          className={styles.emailInput}
          placeholder="E-posta adresi"
        />
        <div className={styles.button}>
          <button className={styles.startButton}>
            Başlayın{" "}
            <span className={styles.icon}>
              <BiChevronRight />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Main;
