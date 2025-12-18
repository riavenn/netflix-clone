import { Link } from "react-router-dom";
import LanguageSelector from "../LangugeSelector/LanguageSelector";
import styles from "./Header.module.css";

function Header() {
  return (
    <div className={styles.headerContainer}>
      <Link to="/">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="netflix"
          width={125}
          className={styles.image}
        />
      </Link>
      <div className={styles.headerRight}>
        <LanguageSelector />
        <Link to={"/login"}>
          <button className={styles.headerLoginButton}>Oturum Aç</button>
        </Link>
      </div>
    </div>
  );
}

export default Header;
