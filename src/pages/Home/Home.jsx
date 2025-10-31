import React from "react";
import banner from "../../assets/images/img-123.jpg"

const Home = () => {
  return (
    <section id="home" className="home mt-5 pt-5">
      <div className="banner_section layout_padding">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="taital_main">
                <h4 className="banner_taital">GRAM RITE SOLUTIONS</h4>
                <p className="banner_text">
                  Empowering Rural India through Innovative Software, Training, and Hardware Solutions
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <img src={banner} className="rounded-circle img-fluid" alt="Banner" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
