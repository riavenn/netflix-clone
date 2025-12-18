import { useState } from "react";
import styles from "./Faq.module.css";
import { GoPlus } from "react-icons/go";
import { AiOutlineClose } from "react-icons/ai";

function Question({ questionText, answerText }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAnswer = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={styles.questionContainer}>
      <div className={styles.question} onClick={toggleAnswer}>
        <p className={styles.questionText}>{questionText}</p>
        <i className={styles.questionIcon}>
          {isOpen ? <AiOutlineClose /> : <GoPlus />}
        </i>
      </div>

      {isOpen && (
        <div className={styles.answer}>
          <p>{answerText}</p>
        </div>
      )}
    </div>
  );
}

const faqData = [
  {
    questionText: "Netflix nedir?",
    answerText:
      "Netflix; internet bağlantılı binlerce cihazda ödüllü diziler, filmler, animeler, belgeseller ve daha fazlasını içeren geniş bir arşiv sunan bir streaming hizmetidir.Tek bir reklam olmadan, istediğiniz kadar, istediğiniz zaman izleyebilirsiniz - hepsi aylık düşük bir ücret karşılığında. Her zaman keşfedilecek yeni bir şeyler var, üstelik her hafta yeni diziler ve filmler ekleniyor!",
  },
  {
    questionText: "Netflix'in maliyeti nedir?",
    answerText:
      "Netflix'i sabit bir aylık ücretle akıllı telefonunuzda, tabletinizde, Akıllı TV'nizde, dizüstü bilgisayarınızda veya yayın cihazınızda izleyebilirsiniz. Aylık plan ücretleri 189,99 TL ile 379,99 TL arasında değişmektedir.",
  },
  {
    questionText: "Nerede izleyebilirim?",
    answerText:
      "İstediğiniz yerde, istediğiniz zaman izleyin. Bilgisayarınızda netflix.com adresinden veya akıllı TV'ler, akıllı telefonlar, tabletler, medya oynatıcılar ve oyun konsolları dâhil Netflix uygulamasını sunan, internet bağlantılı herhangi bir cihazda anında izlemek için Netflix hesabınızla oturum açın. Favori içeriklerinizi iOS veya Android uygulamasıyla da indirebilirsiniz. Seyahatteyken ve internet bağlantısı olmadan izlemek için indirilenleri kullanın. Netflix'i her yere beraberinizde götürün.",
  },
  {
    questionText: "Nasıl iptal ederim?",
    answerText:
      "Netflix esnektir. Hesabınızı çevrimiçi olarak iki tıklamayla kolayca iptal edebilirsiniz. İptal ücreti yoktur. Hesabınızı istediğiniz zaman başlatabilir, istediğiniz zaman durdurabilirsiniz.",
  },
  {
    questionText: "Netflix'te ne izleyebilirim?",
    answerText:
      "Netflix, uzun metrajlı filmler, belgeseller, diziler ve programlar, anime, ödüllü Netflix orijinal içerikleri ve daha fazlasından oluşan kapsamlı bir kütüphaneye sahiptir. İstediğiniz her zaman, istediğiniz kadar çok şey izleyin.",
  },
  {
    questionText: "Netflix çocuklar için uygun mudur?",
    answerText:
      "Üyeliğinize dâhil olan Netflix Çocuk deneyimi, çocukların ailece izlenebilecek dizi ve filmleri kendilerine özel bir alanda izlemelerini sağlarken kontrolü ebeveynlere verir.Çocuk profillerinde bulunan PIN korumalı ebeveyn kontrolleri sayesinde, çocukların izleyebileceği içeriklerin yetişkinlik düzeylerini kısıtlayabilir ve onların görmesini istemediğiniz belirli içerikleri engelleyebilirsiniz.",
  },
];

function Faq() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Sıkça Sorulan sorular</h2>
      <div className={styles.questions}>
        {faqData.map((question, index) => (
          <Question
            key={index}
            questionText={question.questionText}
            answerText={question.answerText}
          />
        ))}
      </div>
    </div>
  );
}

export default Faq;
