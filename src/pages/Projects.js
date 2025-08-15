import { useState } from "react";
import "../style/main.css";


function Projects() {
  const slides = [
    {
      img: "/assets/project1.png",
      tech: "JavaScript CSS HTML",
    },
    {
      img: "/assets/project2.png",
      tech: "JS Next.js Bootstrap",
    },
    {
      img: "/assets/project3.png",
      tech: "React Node.js MongoDB Express",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="project" id="project">
      <h2 className="heading">
        latest <span>projects</span>
      </h2>
      <p style={{ fontSize: "1.4rem" }}>
        All remaining projects can be found on GitHub
      </p>

      <div className="slider">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? "active" : ""}`}
          >
            <img src={slide.img} alt={`Project ${index + 1}`} style={{ filter: "blur(2px)" }} />
            <div className="caption">
              <p className="tech">{slide.tech}</p>
            </div>
          </div>
        ))}

        
        <div className="nav prev" onClick={prevSlide}>
          &#10094;
        </div>
        <div className="nav next" onClick={nextSlide}>
          &#10095;
        </div>
      </div>
    </section>
  );
}

export default Projects;
