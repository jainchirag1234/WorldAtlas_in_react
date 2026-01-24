import { MdArrowRightAlt } from "react-icons/md";
export const HeroSection = () => {
  return (
    <main className="hero-section main">
      <div className="hero-section main">
        <div className="container grid grid-two-cols">
          <div className="hero-content">
            <h1 className="heading-xl">
              Explore the World, One Contry at a Time
            </h1>
            <p className="paragraph">
              Discover the history,culture,and beauty of every
              nation.Sort,search,and filter through countries to find the
              details you.
            </p>
            <button className="btn btn-darken btn-inline bg-white-box">
              Start Exploring <MdArrowRightAlt />
            </button>
          </div>
          <div className="hero-image">
            <img src="/images/world.png" alt="world" className="banner-image" />
          </div>
        </div>
      </div>
    </main>
  );
};
