export default function Home() {
  return (
    <>
      <header className="home-image">
        <div className="home-text">
          <h1 className="home-title">Suheily Cuevas</h1>
          <p className="home-sub">
            Welcome! I’m a Latina Information Technology and Management student passionate about technology, creativity, and continuous growth.
          </p>
        </div>
        <a href="#about" className="learnmore">Learn more ↓</a>
      </header>

      <section className="about-me" id="about">
        <h2 className="about-title">ABOUT ME</h2>
        <p className="about-text">
          My name is Suheily Cuevas, and I'm a proud Puerto Rican and Mexican woman born and raised in Chicago, IL...
        </p>
        {/* Add all your about section paragraphs */}
      </section>
    </>
  );
}
