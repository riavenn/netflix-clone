import styles from "../Contents/Contents.module.css";
import { FaPlay } from "react-icons/fa";
import { IoIosInformationCircleOutline } from "react-icons/io";
import CustomSlider from "../../components/CustomSlider/CustomSlider";

const Cards = ({ title, category }) => {
  return (
    <div className={styles.cardsTitle}>
      <h2>{title}</h2>
      <div className={styles.cards}>
        <CustomSlider items={category} />
      </div>
    </div>
  );
};

const navbarLinks = [
  {
    name: "Home",
  },
  {
    name: "TV Shows",
  },
  {
    name: "Movies",
  },
  {
    name: "New & Popular",
  },
  {
    name: "My List",
  },
  {
    name: "Browse by Languages",
  },
];

const populars = [
  {
    imageUrl:
      "https://dnm.nflximg.net/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABfOyaTe3K0UzvYzgoKQKXE950ftfD0tbncPojkz6JNAb1Eh0nY_4OOvGFRdQaX_qhmEkDnFgenxBt6S7YFKmZweevA6m0ADeZxc.jpg?r=32c",
  },
  {
    imageUrl:
      "https://dnm.nflximg.net/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABf5wcq-wM51HM_1MlhBHjoNz5Ntl268G2JVTcxxfVr5NrXwNzOC2CpEnC7fM_vrvZItYSqsQ6z5fkJdsndVOHoqwnKgWcCqzmRQ.jpg?r=4cd",
  },
  {
    imageUrl:
      "https://dnm.nflximg.net/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABT3QIu4C_wArqBM8P4VLQSffx00mdjuL3GkfcpRbCQyVc9c_5C_KxpJ3sEFNOtqKRFwwPyv53N-m8pZHYkm25-kijprxZ8rRngo.jpg?r=98f",
  },
  {
    imageUrl:
      "https://dnm.nflximg.net/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABb0jvbb2jwyTtdiBAXyshHzOBmANdgaDPKT_7qPG8mlgUmE4LDAViIx-e_hBrf5M1VGkdjNPq9KMCH5anQFPBUrzCbdm590CjF8.jpg?r=fc6",
  },
  {
    imageUrl:
      "https://dnm.nflximg.net/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABVLbnXl_Qtls1lvBUqhVz0mzLHYhyJIc41tpBwItaMm2kBwaNBcBHEjoY8yK3qQuDAi7edTVqMklQ_7i0bhNjnQFSEtvWbkxFAo.jpg?r=fe8",
  },
  {
    imageUrl:
      "https://dnm.nflximg.net/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABU54UkNzf5QM6qcM9_eJUh-63BIrfku6Dc_tytK50JLw_OR6ukKFo5DsZjAsVPBJEockXTfZfE2c1tumdKFfMBKHZiRslPYvkOk.jpg?r=f30",
  },
  {
    imageUrl:
      "https://dnm.nflximg.net/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABe37rwa21DVmEHEDXZPjwwdV8lXTXKkmzFTceYxOoo7RVNGntYjEO0eGQ7FhZRh1_LuFtO5YQ0ykD63xHhBpzPTEi_ZL4iJA2bs.jpg?r=d78",
  },
  {
    imageUrl:
      "https://dnm.nflximg.net/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABUUKFLDIjDOou8klxSUTKy7MtaOFHJbD92zXf6g5WqskQsLVs8Goy19auM7KhqFd9g_GGV-WOEzDHq-r9hAV_s3WgDE-oVnlaDA.jpg?r=b5a",
  },
];

const scifiAndHorror = [
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABVa_yQPdMv1t4skS83TcjUBtbWzHVbJQ6BMj-E1XtgSmF_qz3XOXekgen3GjUYObS9r5ONb9198r8alyTosqRuaygbLUFXFnOl0.jpg?r=f83",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABYUR-uBJa9x8uROsW5aP13FGAhEWWPHtxihSIWC8xUWN52Mr2SA7wjsAjBY8A1oI__wPPlZShEn9BhlRlbPB9SkzkbARNeNIAVQ.jpg?r=bc4",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABddHoWsRg6csEIVBpP7yuWFYHvZD9BaFDegDi_mPjfh8OihjnrmI2cfGCB3g5BYEYJjENFwpvG5wM0V8kXEc9ToG2tEVpDW8IV0.jpg?r=edf",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABQiA6jflzTwmSvke0Lssz3TynKPDxa3tfOLD7Lf3Cn0MSlCdxo49lEb1vaOoUT-LHXt058FUFWJeyyRhCNgMitwMKB7tUwlpzjM.jpg?r=e6d",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABQodTABP8fT3_W9n_h8pDyhwbdvgKFH-BWPvbhPcf-ahPEM7bHApNlWmDeoJuqMZT4kz5tT5feTxq8M5BCtLo9cpRrfNtQEVSGw.jpg?r=316",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABcklblCv8j4AUrsuE49v-3ClsO7ibOvtAkcnDVGIprAwKnN2zcAsXv1gqOVgoroUD4WBhOo1WD4wIE6lhK50ww7VeQIC7FxCMOs.jpg?r=e83",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABddHoWsRg6csEIVBpP7yuWFYHvZD9BaFDegDi_mPjfh8OihjnrmI2cfGCB3g5BYEYJjENFwpvG5wM0V8kXEc9ToG2tEVpDW8IV0.jpg?r=edf",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABQodTABP8fT3_W9n_h8pDyhwbdvgKFH-BWPvbhPcf-ahPEM7bHApNlWmDeoJuqMZT4kz5tT5feTxq8M5BCtLo9cpRrfNtQEVSGw.jpg?r=316",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABcd-SMcrylm2JjC1YFcsclSbT6t-PDjLnxJDEmGmd5U2fgvi0OeOSI-3QKZuFSMZ3AFH4VFTfQ3RS2ZE14wdIceB6ZkWI3sN8H4.jpg?r=7e3",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABeQ8EHPNQwY_W4dXXv6uHATRBcVJ-WQD51Mnj2cfw3-AW-um3ykvfZZglziwQdCbnc5BS7hDF6jVdqVGEu8JoUiWhQdinFwOEUY.jpg?r=34d",
  },
];

const historical = [
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABVNyOvrB9IGRKQECmsGt4wGT_hrEzsM5GLfBK_h_MKb9aOkcGTJTRqxka0lBEuCdIlYt9_jPjiUkgE8Ei-t4sUx3gUzAiI9wXu4.jpg?r=85f",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABQMxWeJmmJ-4k2elJ4Rm309aJjOE6fNgXoWlMd7Ig6mjFBOUfNnN-GVeGwEOnG6_cTqKBm4awY7ZcE_l9535foRkycrSuz3Ig2w.jpg?r=641",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABQJ3-wAyVqrlkvg4WoQyVo96pTD_Nd2DLEQOiYs-m35NsnY7ncdwMijoc59mRv7Fik_BbZvoS6xmrDIyDZOYb4XKBL5EWc0tci8.jpg?r=72d",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABZiLCcBBEMEj8234TlqpOHTJi4yOlfVuAzW4EOhMCkcV4ntOdROZHkXT2PjpbwvzOzs_NnckfZesU45eihYTfChvDpkhoovn_lo.jpg?r=b46",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABYTXT9qciKEGegqJsg0ZiNeciRgAzS-Vl3kx5iOTRZSyPoFewFCjsesUNEJdrzozl9KtlyAyCia8LSy7f9zKI-FKa3zEeckJ_DI.jpg?r=3be",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABcVJxQ_LDeczJQl_J0mtWjeWsL5M3W1R5AELl_d7AMUu9gveBbHr8Oeg0Jrt57jCkr_W2E1Axp_3nW6zGCqXxfoLhxm_2GMMG-0.jpg?r=9cc",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABZiLCcBBEMEj8234TlqpOHTJi4yOlfVuAzW4EOhMCkcV4ntOdROZHkXT2PjpbwvzOzs_NnckfZesU45eihYTfChvDpkhoovn_lo.jpg?r=b46",
  },
];

const crimeTvDramas = [
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABUePGpK1Hpv0A4yY9wAznNJFwYkRLGGQa5PijYmTyTiMmaquLM-Ku2fB9NVvwRousiTSaxWm6iIec5A-35JCtowpngFEQokg3d7bnU_D1QScg0Au6a_ZIVmD8ko_7GPmGZw3-j111DsCHTVttggFq1u5CuR2oDNTjrCGlYY.jpg?r=5ed",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABU05zcFaFu9ptUqDJo1dfKvx85qMyxW8YoiGNl8yZSma1Uu7SWuWDZ_-A5znpdntNzft0bTT_HThTfz4sbwc2v28m-Tvrtyxbx5TnLiTkJZWl0jhGpPdZjZ9dIdCv2Txmu22D4FBMTxEpC7gnXbRSRswhTTBij_yAm97ydE.jpg?r=787",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABYwl5bIQlYoJiuKHEiCK3GkGyt8oOUrF5-SI0fZKna9RNGKA2RiCa0PFd8BPa0LWx-Q704-InMOXw0Usofvb1TU_0LakWKD1qmo.jpg?r=2f9",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABch_lybVVoKg4jWL_kasFJJvvRelh5ytCp4psTshddBbrEC6tDhM7lKNr_sy3jyeyV7JGseFHrdgPFBH_oOpO8YQ6gigXH3lkrA.jpg?r=3ec",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABXfDpElyA2gm-gM9FGAy5xifuzChtPzOoXfcpnBIO_jlmdFFfhcGxtFNpVM5Cp5Q2B-JLeF9ktj5o-lXVQqqOh52-N-cuqP113Y.jpg?r=9b3",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABV1oSGE66xJ2WGdghxBnp6DCfvqWEv89JGQx9--334Un3mx4fq6f_K7mf24uW-GeuUS9UN_aIri_kqOyeY1ipTwdip8sfT-DXNU.jpg?r=5d8",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABYwl5bIQlYoJiuKHEiCK3GkGyt8oOUrF5-SI0fZKna9RNGKA2RiCa0PFd8BPa0LWx-Q704-InMOXw0Usofvb1TU_0LakWKD1qmo.jpg?r=2f9",
  },
];

const newOnNetflix = [
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABXTKEEApDV40pVGuUzOOfyc4CAvMHANjmn3JXbu8YuXV1wDN0pRehsvemy1ANdrJpgzDWaY1H3C0K0jLZTHTdI3Alu5659fY721m1vWH8MFAa2FnYENZN90bTTftnr3ZovWqZtBSc45XoMhpGBKLuYh4OdXLe5NEJegccGc.jpg?r=2e9",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABUePGpK1Hpv0A4yY9wAznNJFwYkRLGGQa5PijYmTyTiMmaquLM-Ku2fB9NVvwRousiTSaxWm6iIec5A-35JCtowpngFEQokg3d7bnU_D1QScg0Au6a_ZIVmD8ko_7GPmGZw3-j111DsCHTVttggFq1u5CuR2oDNTjrCGlYY.jpg?r=5ed",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABXooLDve8ppkN6BlyoOsfoBShkw4KRcsrUz5HF2KS6DR0BynRyKzme9-IVdqVHv7US6cLUqFFAef13YabfFwrM5L4jWv5abYZt0.jpg?r=459",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABYUR-uBJa9x8uROsW5aP13FGAhEWWPHtxihSIWC8xUWN52Mr2SA7wjsAjBY8A1oI__wPPlZShEn9BhlRlbPB9SkzkbARNeNIAVQ.jpg?r=bc4",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABawcC6zMJEAq_Abv_4k4iA3AL-Y7FVyFqQ6MH-AVGuQnuEcXswIEf5ZemziwsbEoUwn8HA3gVkLqwtLH4joxm5GjBteE4qW_pTI.jpg?r=335",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABU05zcFaFu9ptUqDJo1dfKvx85qMyxW8YoiGNl8yZSma1Uu7SWuWDZ_-A5znpdntNzft0bTT_HThTfz4sbwc2v28m-Tvrtyxbx5TnLiTkJZWl0jhGpPdZjZ9dIdCv2Txmu22D4FBMTxEpC7gnXbRSRswhTTBij_yAm97ydE.jpg?r=787",
  },
  {
    imageUrl:
      "https://occ-0-7293-2774.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABXooLDve8ppkN6BlyoOsfoBShkw4KRcsrUz5HF2KS6DR0BynRyKzme9-IVdqVHv7US6cLUqFFAef13YabfFwrM5L4jWv5abYZt0.jpg?r=459",
  },
];

function Contents() {
  return (
    <div className={styles.container}>
      <div className={styles.displayedContent}>
        <div className={styles.overlay}>
          <div className={styles.navbar}>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
              alt="netflix"
              width={125}
              className={styles.image}
            />
            <div className={styles.navbarLinks}>
              <ul className={styles.linksContainer}>
                <li className={styles.links}>
                  {navbarLinks.map((link) => (
                    <a className={styles.link}>{link.name}</a>
                  ))}
                </li>
              </ul>
            </div>
          </div>
          <div className={styles.mainContent}>
            <div className={styles.logo}>
              <img
                src="https://images.ctfassets.net/y2ske730sjqp/4aEQ1zAUZF5pLSDtfviWjb/ba04f8d5bd01428f6e3803cc6effaf30/Netflix_N.png?w=300"
                alt="netflix logo"
                width={25}
              />
              <span className={styles.logoText}>SERIES</span>
            </div>
            <div className={styles.title}>
              LA CASA <br />
              <span className={styles.title2}>DE</span> PAPEL
            </div>
            <div className={styles.contentInformation}>
              <div className={styles.dailyRanking}>
                <div className={styles.dailyRankingIcon}>
                  TOP <br />
                  10
                </div>
                <div className={styles.dailyRankingText}>
                  #1 in TV Shows Today
                </div>
              </div>
              <div className={styles.description}>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam
                iste ducimus ipsam ipsa reiciendis eaque delectus obcaecati ut
                laborum suscipit perferendis dicta incidunt voluptatibus commodi
                odio animi voluptas quaerat aliquid vitae maiores officiis,
                magnam qui earum fugit? Repellendus, consectetur quis.
              </div>
              <div className={styles.contentInformationBottom}>
                <div className={styles.playButtonContainer}>
                  <i className={styles.playButtonIcon}>
                    <FaPlay />
                  </i>
                  <button className={styles.playButton}>Play</button>
                </div>
                <div className={styles.moreInfoButtonContainer}>
                  <i className={styles.moreInfoButtonIcon}>
                    <IoIosInformationCircleOutline />
                  </i>
                  <button className={styles.moreInfoButton}>More Info</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.cardsContainer}>
        <Cards title={"Popular on Netflix"} category={populars} />
        <Cards title={"TV Sci-Fi & Horror"} category={scifiAndHorror} />
        <Cards title={"Historical TV Shows"} category={historical} />
        <Cards title={"Crime TV Dramas"} category={crimeTvDramas} />
        <Cards title={"New on Netflix"} category={newOnNetflix} />
      </div>
    </div>
  );
}

export default Contents;
