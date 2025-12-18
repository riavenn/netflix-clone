import { Link } from "react-router-dom";
import styles from "../Login/Login.module.css";
import LanguageSelector from "../../components/LangugeSelector/LanguageSelector";

const links = [
  {
    name: "SSS",
    url: "/sss",
  },
  {
    name: "Yardım Merkezi",
    url: "/yardim-merkezi",
  },
  {
    name: "Kullanım Koşulları",
    url: "/kullanim-kosullari",
  },
  {
    name: "Gizlilik",
    url: "/gizlilik",
  },
  {
    name: "Çerez Tercihleri",
    url: "/cerez-tercihleri",
  },
  {
    name: "Kurumsal Bilgiler",
    url: "/kurumsal-bilgiler",
  },
];

function Login() {
  return (
    <div className={styles.container}>
      <div className={styles.mainContent}>
        <div className={styles.header}>
          {" "}
          <Link to={"/"}>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
              alt="netflix"
              width={125}
              className={styles.image}
            />
          </Link>
        </div>
        <div className={styles.loginForm}>
          <form className={styles.form}>
            <h1 className={styles.formTitle}>Oturum aç</h1>
            <input
              type="text"
              className={styles.email}
              placeholder="E-posta veya cep telefonu numarası"
            />
            <input
              type="password"
              className={styles.password}
              placeholder="Parola"
            />
          </form>
          <Link to={"/contents"}>
            <button className={styles.loginButton}>Oturum aç</button>
          </Link>
          <div className={styles.dividerText}>VEYA</div>
          <button className={styles.loginButton2}>
            Oturum açma kodu kullan
          </button>
          <a className={styles.forgetPassword}>Parolayı mı unuttunuz?</a>
          <div className={styles.checkboxContainer}>
            <input type="checkbox" className={styles.checkbox} />
            <p className={styles.checkboxText}>Beni hatırla</p>
          </div>
          <div className={styles.joinAndSignUp}>
            <p className={styles.joinAndSignUpText}>
              Netflix'e katılmak ister misiniz?<strong>Şimdi kaydolun.</strong>
            </p>
          </div>
          <div className={styles.captcha}>
            <p className={styles.captchaText}>
              Bu sayfa robot olmadığınızı kanıtlamak için Google reCAPTCHA
              tarafından korunuyor.
            </p>
            <p className={styles.captchaText2}>Daha fazla bilgi alın.</p>
          </div>
        </div>
      </div>
      <div className={styles.footer}>
        <a className={styles.footerText}>
          Sorularınız mı var? 0850-390-7444 numaralı telefonu (ücretsiz) arayın
        </a>
        <div className={styles.links}>
          {links.map((link, index) => (
            <Link className={styles.link} key={index} to={link.url}>
              {link.name}
            </Link>
          ))}
        </div>
        <div className={styles.languageSelector}>
          <LanguageSelector />
        </div>
      </div>
    </div>
  );
}

export default Login;
