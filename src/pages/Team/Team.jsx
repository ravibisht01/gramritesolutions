import React, { useState } from "react";
import team1 from "../../assets/images/team-1.jpeg";
import team2 from "../../assets/images/team-2.jpeg";
import team3 from "../../assets/images/team-3.jpg";

const TeamSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    {
      members: [
        {
          img: team1,
          name: "Karan Joshi",
          role: "Developer",
          desc: "Karan has been working in tech for good projects for more than the last six years and has 6-year experience of in building project for implementation at the grassroots. Apart form this he has worked on projects that devlop CMS, IVRs, and dashboards for grassroots organizations and academia. Currently,Karan is also the CTO of GRAM RITE Solutions",
        },
        {
          img: team2,
          name: "Vinay Taragi",
          role: "Operation",
          desc: "Vinay is a rural entrepreneur that started his journey as an entrepreneur with his institute Techozone Academy he has trained more the 2000 students in digital, functional, and financial literacy in different areas of India Vinay is also the CEO of GRAMRITR Solutions",
        },
      ],
    },
    {
      members: [
        {
          img: team3,
          name: "Ravindra Bisht",
          role: "VLE",
          desc: "Ravindra is a Village Level Entrepreneur (VLE) at the Hawalbagh Main office of GRAM RITE Solutions in Almora district. He provides various digital services through a rural Common Service Center (CSC). Ravindra also serves as a Banking Correspondent (BC Point) at the same CSC, ensuring that residents in the area have easy access to vital financial services.",
        },
      ],
    },
  ];

  return (
    <div className="team_section layout_padding">
      <div id="carouselExampleIndicators" className="carousel slide">
        {/* Indicators */}
        <ol className="carousel-indicators">
          {slides.map((_, i) => (
            <li
              key={i}
              className={i === activeIndex ? "active" : ""}
              onClick={() => setActiveIndex(i)}
            ></li>
          ))}
        </ol>

        {/* Carousel Items */}
        <div className="carousel-inner">
          {slides.map((slide, i) => (
            <div
              key={i}
              className={`carousel-item ${i === activeIndex ? "active" : ""}`}
            >
              <div className="container">
                <h1 className="blog_taital">
                  <span className="tes_text">Our</span> Team
                </h1>
                <div className="team_section_2 layout_padding">
                  <div className="row">
                    {slide.members.map((m, idx) => (
                      <div key={idx} className="col-md-6">
                        <div className="team_box">
                          <div className="left_main">
                            <div className="image_6">
                              <img src={m.img} alt={m.name} />
                            </div>
                          </div>
                          <div className="right_main">
                            <h6 className="magna_text">{m.name}</h6>
                            <p className="consectetur_text">{m.role}</p>
                          </div>
                          <p className="ipsum_text">{m.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <a
          className="carousel-control-prev"
          href="#!"
          role="button"
          onClick={() =>
            setActiveIndex((prev) =>
              prev === 0 ? slides.length - 1 : prev - 1
            )
          }
        >
          <span className="carousel-control-prev-icon" />
        </a>
        <a
          className="carousel-control-next"
          href="#!"
          role="button"
          onClick={() =>
            setActiveIndex((prev) =>
              prev === slides.length - 1 ? 0 : prev + 1
            )
          }
        >
          <span className="carousel-control-next-icon" />
        </a>
      </div>
    </div>
  );
};

export default TeamSection;
