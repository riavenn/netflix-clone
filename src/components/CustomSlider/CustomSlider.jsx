import { useRef } from "react";
import styles from "./CustomSlider.module.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function CustomSlider({ items }) {
  const trackRef = useRef(null);

  const scrollLeft = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({
        left: -trackRef.current.offsetWidth,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({
        left: trackRef.current.offsetWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={styles.sliderContainer}>
      <button className={`${styles.sliderButton} ${styles.left}`} onClick={scrollLeft}>
        <FaChevronLeft />
      </button>
      <div className={styles.slider}>
        <div className={styles.sliderTrack} ref={trackRef}>
          {items.map((item, index) => (
            <div key={index} className={styles.slide}>
              <img
                src={item.imageUrl}
                alt={`slide-${index}`}
                className={styles.image}
                width={300}
                height={200}
              />
            </div>
          ))}
        </div>
      </div>
      <button className={`${styles.sliderButton} ${styles.right}`} onClick={scrollRight}>
        <FaChevronRight />
      </button>
    </div>
  );
}

export default CustomSlider;
