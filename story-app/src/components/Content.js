function Content() {
  const scenes = [
    {
      number: "01",
      title: "The Challenge",
      text:
        "A hare made fun of a tortoise for moving so slowly. Tired of the teasing, the tortoise challenged the hare to a race.",
    },
    {
      number: "02",
      title: "The Shortcut",
      text:
        "The hare dashed ahead and became so confident that he stopped to nap under a tree, certain the race was already won.",
    },
    {
      number: "03",
      title: "The Finish",
      text:
        "The tortoise never stopped. Step by step, he passed the sleeping hare and crossed the finish line before the hare could catch up.",
    },
  ];

  return (
    <main className="story-content">
      <section className="intro-panel" aria-label="Story introduction">
        <p className="eyebrow">The Race</p>
        <h2>Speed starts the race. Consistency finishes it.</h2>
        <p>
          This fable follows two very different competitors: one who trusts raw
          talent, and one who wins through patience, humility, and discipline.
        </p>
      </section>

      <section className="scene-grid" aria-label="Story scenes">
        {scenes.map((scene) => (
          <article className="scene-card" key={scene.number}>
            <span>{scene.number}</span>
            <h3>{scene.title}</h3>
            <p>{scene.text}</p>
          </article>
        ))}
      </section>

      <section className="quote-band">
        <blockquote>
          "The tortoise never stopped. Slow steps became steady progress, and
          steady progress became the victory."
        </blockquote>
      </section>
    </main>
  );
}

export default Content;
