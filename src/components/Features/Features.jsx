import styles from "./Features.module.css";
import { HiTv } from "react-icons/hi2";
import { MdOutlineDownloading } from "react-icons/md";
import { GoTelescopeFill } from "react-icons/go";
import { RiParentFill } from "react-icons/ri";

function Card({ title, description, cardIcon }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <h2 className={styles.cardTitle}>{title}</h2>
        <p className={styles.description}>{description}</p>
      </div>
      <div className={styles.cardBottom}>
        <i className={styles.icon}>{cardIcon}</i>
      </div>
    </div>
  );
}

const cardData = [
  {
    title: "Televizyonunuzda izleyin",
    description:
      "Akıllı TV, PlayStation, Xbox, Chromecast, Apple TV, Blu⁠-⁠ray oynatıcılar ve daha fazlasında seyredin.",
    cardIcon: <HiTv />,
  },
  {
    title: "Çevrimdışı izlemek için indirin",
    description:
      "En sevdiğiniz içerikleri kolayca kaydedin ve her zaman izleyecek bir şeyleriniz olsun.",
    cardIcon: <MdOutlineDownloading />,
  },
  {
    title: "İstediğiniz her yerde izleyin",
    description:
      "Telefonda, tablette, bilgisayarda, televizyonda sınırsız film ve dizi izleyin.",
    cardIcon: <GoTelescopeFill />,
  },
  {
    title: "Çocuklarınız için profiller oluşturun",
    description:
      "Üyeliğinize dâhil olan bu ücretsiz deneyim sayesinde çocuklarınız, sadece onlara özel bir alanda en sevdikleri karakterlerle maceralara atılabilir.",
    cardIcon: <RiParentFill/>,
  },
];

function Features() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Bize Katılmanız İçin Diğer Nedenler</h2>
      <div className={styles.cards}>
        {cardData.map((card, index) => (
          <Card
            key={index}
            title={card.title}
            description={card.description}
            cardIcon={card.cardIcon}
          />
        ))}
      </div>
    </div>
  );
}

export default Features;
