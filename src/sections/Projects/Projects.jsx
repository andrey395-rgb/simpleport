import React from "react";
import styles from "./ProjectStyles.module.css";
import viberr from "../../assets/assets/cssec-website.png";
import spotiCover from "../../assets/assets/Art/SpotiDupe/Cover.png";
import ProjectCard from "../../common/ProjectCard";
import Pokeball from "../../assets/assets/pokeball.png";
import Order from "../../assets/assets/orderbuild.png";
import Jebran from "../../assets/assets/Jebran_thumbnail.png";
import Golem from "../../assets/assets/delisoft.png";
import Sentiment from "../../assets/assets/sentiment.png";
import MspConvention from "../../assets/assets/msp-convention.svg";
// import { Swiper, SwiperSlide } from "swiper/react";

function Projects() {
  return (
    // const scrollers = document.querySelectorAll(".scroller");

    <section data-aos="fade-up" data-aos-duration="1000" id="projects" className={styles.container}>
      {/* <marquee behavior="" direction=""> */}
      <div className={styles.scroller}>
        <div className={styles.sectionTitle}>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
          <h11>Projects</h11>
        </div>
      </div>

      <div className={styles.projectsContainer}>
        <ProjectCard
          src={MspConvention}
          link={"https://msp-convention-website.vercel.app/"}
          alt={"MSP Davao Research Convention 2026"}
          p={"Project Manager & Frontend Developer"}
        />
        <ProjectCard
          src={viberr}
          link={"https://addu-cssec-website.netlify.app/"}
          alt={"CSSEC Website"}
          p={"Official CSSEC Website"}
        />
        <ProjectCard
          src={spotiCover}
          link={"https://github.com/andrey395-rgb/spotidupe"}
          alt={"SpotiDupe"}
          p={"Music Player"}
        />
        {/* <ProjectCard
          src={Order}
          link={"https://github.com/andrey395-rgb/OrderBuilder"}
          alt={"OrderBuilder"}
          p={"manage order histories"}
        />
        <br /> */}
        <ProjectCard
          src={Jebran}
          link={"https://github.com/andrey395-rgb/OrderBuilder"}
          alt={"Jebran Website"}
          p={"E-commerce Website"}
        />
        <ProjectCard
          src={Golem}
          link={"https://www.bedrockexplorer.com/@delisoft-studios/golem-elemental"}
          alt={"Golem Elemental"}
          p={"Delisoft Studios Addon"}
        />
        <ProjectCard
          src={Sentiment}
          link={"https://github.com/andrey395-rgb/Sentiment-based-Website-Satisfaction-Index-Using-Word-Vectors"}
          alt={"Machine Learning Project"}
          p={"Sentiment Based Website Satisfaction Index Using Word Vectors"}
        />

        {/* <ProjectCard
          src={viberr}
          link={"https://shabbydoo63.github.io/CS1130/"}
          alt={"POKEDEX!"}
          p={"Search/Sort Functions"}
        />
        <ProjectCard
          src={viberr}
          link={"https://shabbydoo63.github.io/CS1130/"}
          alt={"VIBERR"}
          p={"Streaming App"} */}
      </div>
    </section>
  );
}

export default Projects;
