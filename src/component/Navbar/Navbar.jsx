
	// import { Link } from "react-scroll";
	// import Home from "../../pages/Home/Home";
	// import About from "../../pages/About/About";
	// import ServicesSection from "../../pages/Services/Services";
	// import TeamSection from "../../pages/Team/Team";
	// import Footer from "../Footer/Footer";
	// import "./Navbar.css";

	// const Navbar = () => {
	// return (
	// 	<>
	// 	<div className="header_section">
	// 		<nav
	// 		className="navbar navbar-expand-lg fixed-top navbar-visible pb-3" 
	// 		>
	// 		<div className="container">
	// 			{/* Brand */}
	// 			<a className="navbar-brand text-white fw-bold" href="#">
				
	// 			</a>

	// 			{/* Offcanvas Toggler (Hamburger icon) */}
	// 			<button
	// 			className="navbar-toggler"
	// 			type="button"
	// 			data-bs-toggle="offcanvas"
	// 			data-bs-target="#offcanvasNavbar"
	// 			aria-controls="offcanvasNavbar"
	// 			>
	// 			<span className="navbar-toggler-icon"></span>
	// 			</button>

	// 			{/* Offcanvas Menu */}
	// 			<div
	// 			className="offcanvas offcanvas-start text-bg-dark"
	// 			tabIndex="-1"
	// 			id="offcanvasNavbar"
	// 			aria-labelledby="offcanvasNavbarLabel"
	// 			>
	// 			<div className="offcanvas-header">
	// 				<h5 className="offcanvas-title" id="offcanvasNavbarLabel">
	// 				MyBrand
	// 				</h5>
	// 				<button
	// 				type="button"
	// 				className="btn-close btn-close-white"
	// 				data-bs-dismiss="offcanvas"
	// 				aria-label="Close"
	// 				></button>
	// 			</div>

	// 			<div className="offcanvas-body">
	// 				<ul className="navbar-nav justify-content-end flex-grow-1 pe-3 text-start">
	// 				<li className="nav-item">
	// 					<Link
	// 					to="home_section"
	// 					smooth={true}
	// 					duration={100}
	// 					spy={true}
	// 					activeClass="active"
	// 					className="nav-link"
	// 					data-bs-dismiss="offcanvas"
	// 					>
	// 					Home
	// 					</Link>
	// 				</li>
	// 				<li className="nav-item">
	// 					<Link
	// 					to="about_section"
	// 					smooth={true}
	// 					duration={100}
	// 					spy={true}
	// 					activeClass="active"
	// 					className="nav-link"
	// 					data-bs-dismiss="offcanvas"
	// 					>
	// 					About Us
	// 					</Link>
	// 				</li>
	// 				<li className="nav-item">
	// 					<Link
	// 					to="services_section"
	// 					smooth={true}
	// 					duration={100}
	// 					spy={true}
	// 					activeClass="active"
	// 					className="nav-link"
	// 					data-bs-dismiss="offcanvas"
	// 					>
	// 					Our Services
	// 					</Link>
	// 				</li>
	// 				<li className="nav-item">
	// 					<Link
	// 					to="team_section"
	// 					smooth={true}
	// 					duration={100}
	// 					spy={true}
	// 					activeClass="active"
	// 					className="nav-link"
	// 					data-bs-dismiss="offcanvas"
	// 					>
	// 					Team
	// 					</Link>
	// 				</li>
	// 				<li className="nav-item">
	// 					<Link
	// 					to="contact_section"
	// 					smooth={true}
	// 					duration={100}
	// 					spy={true}
	// 					activeClass="active"
	// 					className="nav-link"
	// 					data-bs-dismiss="offcanvas"
	// 					>
	// 					Contact
	// 					</Link>
	// 				</li>
	// 				</ul>
	// 			</div>
	// 			</div>
	// 		</div>
	// 		</nav>

	// 		{/* Page Sections */}
	// 		<section id="home_section">
	// 		<Home />
	// 		</section>
	// 	</div>

	// 	<section id="about_section" className="about_section layout_padding">
	// 		<About />
	// 	</section>

	// 	<section id="services_section" className="services_section layout_padding">
	// 		<ServicesSection />
	// 	</section>

	// 	<section id="team_section" className="team_section layout_padding">
	// 		<TeamSection />
	// 	</section>

	// 	<section id="contact_section" className="footer_section layout_padding">
	// 		<Footer />
	// 	</section>
	// 	</>
	// );
	// };

	// export default Navbar;


	import React from "react";
import { Link } from "react-scroll";
import Home from "../../pages/Home/Home";
import About from "../../pages/About/About";
import ServicesSection from "../../pages/Services/Services";
import TeamSection from "../../pages/Team/Team";
import Footer from "../Footer/Footer";
import "./Navbar.css";

const Navbar = () => {
  return (
    <>
      <div className="header_section">
        <nav className="navbar navbar-expand-lg fixed-top navbar-visible pb-3">
          <div className="container">
            {/* Offcanvas Toggle */}
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasNavbar"
              aria-controls="offcanvasNavbar"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* Offcanvas Menu */}
            <div
              className="offcanvas offcanvas-start text-bg-dark"
              tabIndex="-1"
              id="offcanvasNavbar"
              aria-labelledby="offcanvasNavbarLabel"
            >
              <div className="offcanvas-header">
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  data-bs-dismiss="offcanvas"
                  aria-label="Close"
                ></button>
              </div>

              <div className="offcanvas-body">
                <ul className="navbar-nav justify-content-end flex-grow-1 pe-3 text-start">
                  {[
                    { to: "home_section", label: "Home" },
                    { to: "about_section", label: "About Us" },
                    { to: "services_section", label: "Our Services" },
                    { to: "team_section", label: "Team" },
                    { to: "contact_section", label: "Contact" },
                  ].map((item) => (
                    <li className="nav-item" key={item.to}>
                      <Link
                        to={item.to}
                        smooth={true}
                        duration={100}
                        spy={true}
                        offset={-80} // Adjust navbar height
                        activeClass="active"
                        className="nav-link"
                        data-bs-dismiss="offcanvas"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </nav>

        {/* Page Sections */}
        <section id="home_section">
          <Home />
        </section>
      </div>

      <section id="about_section" className="about_section layout_padding">
        <About />
      </section>

      <section id="services_section" className="services_section layout_padding">
        <ServicesSection />
      </section>

      <section id="team_section" className="team_section layout_padding">
        <TeamSection />
      </section>

      <section id="contact_section" className="footer_section layout_padding">
        <Footer />
      </section>
    </>
  );
};

export default Navbar;
