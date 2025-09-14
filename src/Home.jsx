import { Link } from 'react-router-dom'
import './Home.css'
function Home(){
    return(
        <>
        <header>
            <h1>MySite</h1>
            <nav>
            <Link to="#">Home</Link>
            <Link to="/about">About</Link>
            <Link to="#">Services</Link>
            <Link to="/contact">Contact</Link>
            </nav>
  </header>

  {/* <!-- Hero --> */}
  <section className="hero">
        <div>
        <h2>Welcome to My Website</h2>
        <p>This is a simple homepage with a navbar, a hero section, and some cards below.</p>
        </div>
  </section>

  {/* <!-- Cards --> */}
  <section className="cards">
    <div className="card">
      <h3>Card One</h3>
      <p>Some quick example text to build on the card content.</p>
    </div>
    <div className="card">
      <h3>Card Two</h3>
      <p>This card has supporting content below as a natural lead-in.</p>
    </div>
    <div className="card">
      <h3>Card Three</h3>
      <p>More example text for the third card in the row.</p>
    </div>
  </section>

  {/* <!-- Footer --> */}
  <footer>
    &copy; 2025 MySite | All Rights Reserved
  </footer></>
    )
}

export default Home