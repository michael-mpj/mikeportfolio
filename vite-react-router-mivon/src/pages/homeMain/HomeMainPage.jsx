import { Link } from "react-router-dom";

const serviceTags = ["UI/UX Design", "Development", "SEO &SMM", "Marketing"];

const portfolioItems = [
  {
    image: "assets/imgs/works/w11.jpg",
    tags: ["Design", "Marketing"],
    title: "Stellantis",
  },
  {
    image: "assets/imgs/works/w1.png",
    tags: ["Design", "Branding"],
    title: "Stellar Tech",
  },
];

export function HomeMainPage() {
  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <main className="o-hidden">
          <header className="hero-style1 position-relative o-hidden">
            <div className="bg-img" data-background="assets/imgs/pattern-bg.webp"></div>
            <div className="container position-relative z-index-2">
              <div className="row">
                <div className="col-lg-8">
                  <div className="mb-80px md-mb50">
                    <h1 className="fs-75">
                      Blending creativity & strategy to build brands &
                      <span className="opacity-5 underline d-inline"> design websites</span>.
                    </h1>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-4 d-flex align-items-end md-order-1">
                    <div className="tags md-mb50">
                      {serviceTags.map((tag) => (
                        <Link key={tag} to="/pages/services">
                          {tag}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-lg-4 d-flex justify-content-center md-order-2">
                    <div className="circle-button">
                      <div className="rotate-circle fs-24 text-uppercase">
                        <svg className="textcircle" viewBox="0 0 500 500">
                          <defs>
                            <path
                              id="textcircle"
                              d="M250,400 a150,150 0 0,1 0,-300a150,150 0 0,1 0,300Z"
                            ></path>
                          </defs>
                          <text>
                            <textPath xlinkHref="#textcircle" textLength="900">
                              Branding - Trening - Marketing -
                            </textPath>
                          </text>
                        </svg>
                      </div>
                      <div className="icon text-align-center">
                        <span className="w-80px">
                          <img src="assets/imgs/shape1.png" alt="" />
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-4 md-order-1 md-mb80">
                    <p className="fs-18">
                      We build brands that shape places and move people. We partner with bold
                      thinkers who see design as a catalyst for change.
                    </p>
                    <Link to="/pages/about" className="butn-arrow mt-30px">
                      <span className="text-uppercase fs-14 fw-500">Know More</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <section className="hr-sec p-0">
            <div className="hr-container row">
              {portfolioItems.map((item) => (
                <div key={item.title} className="item-panel col-12 col-md-6 md-mb30">
                  <div className="fit-img">
                    <img src={item.image} alt={item.title} />
                    <div className="cont">
                      <div className="tags fs-14 text-uppercase">
                        {item.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <Link to="/portfolio/project-details" className="butn-arrow butn-blur">
                        <span className="text-uppercase fs-16 fw-500">{item.title}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="serv-style4 pt-0">
            <div className="container">
              <div className="sec-head bord mb-80px">
                <div className="row">
                  <div className="col-lg-4">
                    <h6 className="text-uppercase">Services</h6>
                  </div>
                  <div className="col-lg-5 col-md-8">
                    <h2 className="fs-60 text-uppercase">
                      <span className="opacity-7 d-inline">Our</span>
                      <br />
                      capabilities.
                    </h2>
                  </div>
                  <div className="col-lg-3 col-md-4 sm-hide d-flex justify-content-end">
                    <Link to="/pages/pricing" className="butn-more d-flex align-items-center">
                      <span className="text-uppercase fs-14 fw-500">See Pricing</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <footer className="footer-style1 pb-50px">
            <div className="container">
              <div className="row sm-marg">
                <div className="col-lg-8">
                  <h2>
                    <span className="opacity-7">Let’s</span>
                    <br />
                    Start your project
                  </h2>
                  <Link to="/pages/contact" className="butn-arrow butn-rounded">
                    <span className="text-uppercase fs-14 fw-500">Get In Touch</span>
                  </Link>
                </div>
                <div className="col-lg-4">
                  <h5>Explore the Socials of MikeMPJ</h5>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
