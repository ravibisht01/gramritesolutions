import React from "react";
import icon1 from "../../assets/images/icon-1.png";
import icon2 from "../../assets/images/icon-3.png";
import icon3 from "../../assets/images/icon-4.png";

const ServicesSection = () => {
  return (
      <div className="services_section layout_padding">
        <div className="container">
          <h1 className="service_taital">
            <span className="our_text">Our</span> Services
          </h1>
          <div className="services_section_2">
            <div className="row">
              {/* Solution Design */}
              <div className="col-sm-4">
                <div className="icon_1">
                  <img src={icon1} alt="Solution Design" />
                </div>
                <h4 className="design_text">Solution Design</h4>
                <p className="lorem_text">
                  The process of conceptualising software requirements into
                  actual software execution is known as software design. Our
                  approach to software solution design is rooted in
                  understanding the unique challenges faced by rural
                  communities. The specific needs of rural areas are viewed as
                  difficulties, and the best solution is sought after. Our
                  designs are not just technologically advanced, but also
                  socially and environmentally responsible, ensuring sustainable
                  growth for rural development.
                </p>
              </div>

              {/* Data Management */}
              <div className="col-sm-4">
                <div className="icon_3">
                  <img src={icon2} alt="Data Management" />
                </div>
                <h4 className="design_text">Data Management</h4>
                <p className="lorem_text">
                  We are experts at handling vast volumes of data and specialise
                  in building user-friendly systems that make it easier to
                  navigate and utilise big datasets. Our products enable users
                  to easily access and interpret complex information,
                  transforming data into actionable insights for streamlined
                  decision-making and improved rural development.
                </p>
                <div className="read_bt_2">
                  <a href="#">Read More</a>
                </div>
              </div>

              {/* Trainings */}
              <div className="col-sm-4">
                <div className="icon_1">
                  <img src={icon3} alt="Trainings" />
                </div>
                <h4 className="design_text">Trainings</h4>
                <p className="lorem_text">
                  We are committed to bridging the digital divide in rural and
                  remote areas. Our comprehensive training programs cover
                  digital literacy, financial literacy, and online safety
                  practices. Communities can navigate the digital world
                  confidently and securely if they are equipped with these
                  fundamental skills, paving the way for a future that is both
                  more promising and inclusive.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default ServicesSection;
