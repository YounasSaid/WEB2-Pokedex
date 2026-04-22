import "./About.css";

function About() {
  return (
    <div className="about-page">
      <h1>About</h1>
      <div className="about-card">
        <p>
          This Pokédex application was built as an assignment for the WEB2 course at VIA
          University College.
        </p>
        <h2>Features</h2>
        <ul>
          <li>Browse all Pokémon with pagination</li>
          <li>View detailed information including stats, types, abilities, height and weight</li>
          <li>Responsive design that works on mobile and desktop</li>
          <li>Client-side routing with React Router</li>
        </ul>
        <h2>Tech Stack</h2>
        <ul>
          <li>React (with Vite)</li>
          <li>React Router</li>
          <li>PokéAPI</li>
          <li>GitHub Pages</li>
        </ul>
      </div>
    </div>
  );
}

export default About;
