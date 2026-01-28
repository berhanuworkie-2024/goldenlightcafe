import React from 'react';

function Footer(props) {
  return (
    <footer className="main-footer">
      <div className="upper-box">
        <div className="auto-container">
          <div className="row no-gutters">
            <div className="footer-info-box col-md-4 col-sm-6 col-xs-12">
              <div className="info-inner">
                <div className="content">
                  <div className="icon">
                    <span className="flaticon-pin"></span>
                  </div>
                  <div className="text">5 KILO,4 KILO, <br /> Addis Ababa, Ethiopia</div>
                </div>
              </div>
            </div>
            <div className="footer-info-box col-md-4 col-sm-6 col-xs-12">
              <div className="info-inner">
                <div className="content">
                  <div className="icon">
                    <span className="flaticon-email"></span>
                  </div>
                  <div className="text">Email us : <br /> <a
                    href="mailto:contact.contact@autorex.com">berhanuworkie21@gmail.com</a></div>
                </div>
              </div>
            </div>
            <div className="footer-info-box col-md-4 col-sm-6 col-xs-12">
              <div className="info-inner">
                <div className="content">
                  <div className="icon">
                    <span className="flaticon-phone"></span>
                  </div>
                  <div className="text">Call us on : <br /><strong>+ 251-949975878</strong></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
      <div className="widgets-section">
        <div className="auto-container">
          <div className="widgets-inner-container">
            <div className="row clearfix">
              <div className="footer-column col-lg-4">
                <div className="widget widget_about">
                  <div className="text">“Sip, relax, repeat,”

A place to talk, taste, and feel at home,

Moments taste better here,

Good food, good mood, good memories.
                  </div>
                </div>
              </div>
              <div className="footer-column col-lg-4">
                <div className="row">
                  <div className="col-md-6">
                    <div className="widget widget_links">
                      <h4 className="widget_title">Usefull Links</h4>
                      <div className="widget-content">
                        <ul className="list">
                          <li><a href="index.html">Home</a></li>
                          <li><a href="about.html">About Us</a></li>
                          <li><a href="#">Appointment</a></li>
                          <li><a href="testimonial.html">Testimonials</a></li>
                          <li><a href="contact.html">Contact Us</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="widget widget_links">
                      <h4 className="widget_title">Our Services</h4>
                      <div className="widget-content">
                        <ul className="list">
                          <li><a href="#">Freshly brewed coffee & espresso</a></li>
                          <li><a href="#">Coffee catering for events</a></li>
                          <li><a href="#">Dine-in service</a></li>
                          <li><a href="#">Home delivery</a></li>
                          <li><a href="#">Birthday & celebration services</a></li>
                          <li><a href="#">Live music / cultural nights</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="footer-column col-lg-4">
                <div className="widget widget_newsletter">
                  <h4 className="widget_title">Newsletter</h4>
                  <div className="text">Get latest updates and offers.</div>
                  <div className="newsletter-form">
                  </div>
                  <ul className="social-links">
                    <li><a href="https://web.facebook.com/berhanu.workie.3"><span className="fab fa-facebook-f"></span></a></li>
                    <li><a href="https://www.linkedin.com/in/berhanu-workie-b00a23231"><span className="fab fa-linkedin-in"></span></a></li>
                    <li>
                        <a
                          href="https://github.com/berhanuworkie-2024"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="fab fa-github"></span>
                        </a>
                  </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="auto-container">
        <div className="footer-bottom">
          <div className="copyright-text">© Copyright <a href="#">Abe Garage</a> 2025 . All right reserved.</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;