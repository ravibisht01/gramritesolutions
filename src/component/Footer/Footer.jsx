import React from "react";
import call_icon from "../../assets/images/call-icon.png";
import mail_icon from "../../assets/images/mail-icon.png";
import Facebook from "../../assets/images/fb-icon.png";
import Twitter from "../../assets/images/twitter-icon.png";
import LinkedIn from "../../assets/images/linkedin-icon.png";
import YouTube from "../../assets/images/youtub-icon.png";

const Footer = () => {
  return (
    <>
        <div className="container">
          <div className="address_main">
            <div className="address_text">
              <a href="tel:+918630624862">
                <img src={call_icon} alt="Call" />{" "}
                <span>+91-8630624862, 9557077247</span>
              </a>
            </div>
            <div className="address_text">
              <a href="mailto:contact@gramritesolutions.in">
                <img src={mail_icon} alt="Mail" />{" "}
                <span>contact@gramritesolutions.in</span>
              </a>
            </div>
          </div>

          <div className="footer_section_2">
            <h4 className="link_text">Social Media</h4>
            <div className="social_icon">
              <ul>
                <li>
                  <a href="#">
                    <img src={Facebook} alt="Facebook" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <img src={Twitter} alt="Twitter" />
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/company/gramritesolutions/">
                    <img src={LinkedIn} alt="LinkedIn" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <img src={YouTube} alt="YouTube" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

      <div className="copyright_section">
        <div className="container">
          <p className="copyright_text">
            Copyright 2023 All Right Reserved By GRS
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;
