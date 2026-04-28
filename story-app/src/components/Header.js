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

        <div className="hero-scene" aria-hidden="true">
          <div className="sun" />
          <div className="hill hill-back" />
          <div className="hill hill-front" />
          <div className="race-track" />
          <div className="hare">Hare</div>
          <div className="tortoise">Tortoise</div>
        </div>
      </div>
    </header>
  );
}

export default Header;
