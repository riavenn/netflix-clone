import Faq from "../../components/Faq/Faq";
import Features from "../../components/Features/Features";
import Footer from "../../components/Footer/Footer";
import FooterSignUp from "../../components/FooterSignUp/FooterSignUp";
import Header from "../../components/Header/Header";
import Main from "../../components/Main/Main";
import Trends from "../../components/Trends/Trends";
import styles from "../Home/Home.module.css";

function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.topSection}>
        <Header />
        <Main />
      </div>
      <div className={styles.dividerContainer}>
        <div className={styles.divider}></div>
      </div>
      <div className={styles.middleSection}>
        <Trends />
        <Features />
        <Faq />
        <FooterSignUp />
        <Footer />
      </div>
    </div>
  );
}

export default Home;
