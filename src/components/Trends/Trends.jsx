import styles from "./Trends.module.css";

function Card({ cardImageUrl, cardNumber, filmName }) {
  return (
    <div className={styles.cardWrapper}>
      <div className={styles.card}>
        <img src={cardImageUrl} alt={filmName} />
      </div>
      <div className={styles.cardOverlay}></div>
      <p className={styles.cardNumber}>{cardNumber}</p>
    </div>
  );
}

function Trends() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Gündemdekiler</h2>
      <div className={styles.cards}>
        <Card
          cardImageUrl={
            "https://upload.wikimedia.org/wikipedia/tr/c/cc/Stranger_Things_5._sezon.jpg"
          }
          cardNumber={1}
          filmName={"Stranger Things"}
        />
        <Card
          cardImageUrl={
            "https://m.media-amazon.com/images/M/MV5BOTQzMzNmMzUtODgwNS00YTdhLTg5N2MtOWU1YTc4YWY3NjRlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
          }
          cardNumber={2}
          filmName={"The Witcher"}
        />
        <Card
          cardImageUrl={
            "https://tr.web.img4.acsta.net/pictures/22/09/23/15/22/4271932.jpg"
          }
          cardNumber={3}
          filmName={"Wednesday"}
        />
        <Card
          cardImageUrl={
            "https://tr.web.img2.acsta.net/pictures/20/09/25/09/06/0492330.jpg"
          }
          cardNumber={4}
          filmName={"Queens Gambit"}
        />
        <Card
          cardImageUrl={
            "https://tr.web.img3.acsta.net/pictures/17/05/22/16/49/588696.jpg"
          }
          cardNumber={5}
          filmName={"Prison Break"}
        />
        <Card
          cardImageUrl={
            "https://images.justwatch.com/poster/317399453/s332/sezon-2"
          }
          cardNumber={6}
          filmName={"Modern Family"}
        />
        <Card
          cardImageUrl={
            "https://m.media-amazon.com/images/M/MV5BZjkxZWJiNTUtYjQwYS00MTBlLTgwODQtM2FkNWMyMjMwOGZiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
          }
          cardNumber={7}
          filmName={"La Casa De Papel"}
        />
      </div>
    </div>
  );
}

export default Trends;
