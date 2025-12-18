import { BiChevronRight } from "react-icons/bi";
import styles from "./FooterSignUp.module.css";

function FooterSignUp() {
  return (
    <div className={styles.container}>
      <div className={styles.signUpContainer}>
        <p>
          İzlemeye hazır mısınız? Üye olmak ya da hesabınıza tekrar ulaşmak için
          tek yapmanız gereken e-posta adresinizi girmek.
        </p>
        <div className={styles.buttonContainer}>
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
      <div className={styles.bottomSignUp}>
        <p>
          Sorularınız mı var? <u>0850-390-7444</u> numaralı telefonu arayın.
        </p>
      </div>
    </div>
  );
}

export default FooterSignUp;
