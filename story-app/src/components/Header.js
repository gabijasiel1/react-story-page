function Header() {
  return (
    <header className="story-hero">
      <nav className="story-nav" aria-label="Story page">
        <span className="story-mark">Aesop</span>
        <a href="#moral">Moral</a>
      </nav>

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Classic Fable</p>
          <h1>The Tortoise and the Hare</h1>
          <p>
            A polished retelling about patience, focus, and the quiet power of
            showing up one steady step at a time.
          </p>
        </div>

        <div className="hero-scene">
          <img
            src="https://i0.wp.com/doodlewash.com/wp-content/uploads/2020/08/Day-5-Tortoise-And-The-Hare-Watercolor-Painting-Illustration.jpg?fit=1024%2C720&ssl=1"
            alt="Watercolor illustration of the tortoise and the hare"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
