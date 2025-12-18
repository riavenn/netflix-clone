import LanguageSelector from "../LangugeSelector/LanguageSelector";
import styles from "./Footer.module.css";
import { Link } from "react-router-dom";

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
    name: "Hesap",
    url: "/hesap",
  },
  {
    name: "Medya Merkezi",
    url: "/medya-merkezi",
  },
  {
    name: "Yatırımcı İlişlileri",
    url: "/yatirimci-iliskileri",
  },
  {
    name: "İş imkanları",
    url: "/is-imkanlari",
  },
  {
    name: "Hediye Kartı Kullan",
    url: "/hediye-karti-kullan",
  },
  {
    name: "İzleme Yolları",
    url: "/izleme-yollari",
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
  {
    name: "Bize Ulaşım",
    url: "/bize-ulasin",
  },
  {
    name: "Hız Testi",
    url: "/hız-testi",
  },
  {
    name: "Yasal Hükümler",
    url: "/yasal-hükümler",
  },
  {
    name: "Sadece Netflix'te",
    url: "/sadece-netflixte",
  },
];

function Footer() {
  return (
    <div className={styles.container}>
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
      <div className={styles.bottomText}>
        <p>Netflix Türkiye</p>
      </div>
    </div>
  );
}

export default Footer;
