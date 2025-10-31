import React from "react";
import img from "../../assets/images/img-2.png";

const About = () => {
  return (
      <div className="container my-5">
        <div className="row align-items-center py-5">
          <div className="col-md-6">
            <img src={img} alt="About Us" className="img-fluid" />
          </div>
          <div className="col-md-6">
            <h1 className="about_taital">
              About <span className="us_text">Us</span>
            </h1>
            <p className="about_text">
              Gramrite Solutions, founded in 2023, is a solution design firm. We
              intend to develop impactful remedies for the networking hardware
              and software-related challenges faced by rural India. We also
              offer training in above mentioned fields to help India's rural
              young population focus their energies and hone their talents. We
              have successfully executed projects across various states,
              including Odisha, Uttar Pradesh, Bihar, and Maharashtra and are
              hoping to explore further. Our central office is situated in the
              Almora district of Uttarakhand
            </p>
          </div>
        </div>
      </div>
  );
};

export default About;
