import { useState } from "react";
import styles from "./LanguageSelector.module.css";
import { IoLanguage } from "react-icons/io5";

function LanguageSelector() {
  const [language, setLanguage] = useState("Türkçe");

  const handleChange = (e) => {
    setLanguage(e.target.value);
  };

  return (
    <div className={styles.container}>
      <div className={styles.languageSelector}>
        <div className={styles.icon}>
          <IoLanguage />
        </div>
        <select
          className={styles.select}
          value={language}
          onChange={handleChange}>
          <option className={styles.option} value="Türkçe">
            Türkçe
          </option>
          <option className={styles.option} value="English">
            English
          </option>
        </select>
      </div>
    </div>
  );
}

export default LanguageSelector;
