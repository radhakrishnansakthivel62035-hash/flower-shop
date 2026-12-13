
import './App.css'

function App() {
  const flowers = [
    {
      name: 'Lavender',
      price: '₹299',
      image: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=600'
    },
    {
      name: 'Rose Bouquet',
      price: '₹499',
      image: 'https://images.unsplash.com/photo-1644248423203-80e317d78aee?w=600'
    },
    {
      name: 'Tulip Flowers',
      price: '₹399',
      image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600'
    },
    {
      name: 'Sunflower',
      price: '₹349',
      image: 'https://images.unsplash.com/photo-1630074021377-7921ff6e14c6?w=600'
    }
  ]

  return (
    <>
      <nav className="navbar">
        <h2>Bloom & Bliss</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#flowers">Flowers</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <h1>Flowers Make Life Beautiful</h1>
        <p>Bring happiness and freshness into your life.</p>
        <a href="#flowers" className="hero-button">Shop Now</a>
      </section>

      <section className="featured" id="flowers">
        <h2>Our Beautiful Flowers</h2>
        <div className="flower-container">
          {flowers.map((flower) => (
            <div className="flower-card" key={flower.name}>
              <img src={flower.image} alt={flower.name} />
              <h3>{flower.name}</h3>
              <p>{flower.price}</p>
              <button>Buy Now</button>
            </div>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700"
            alt="Beautiful flower bouquet"
          />
        </div>
        <div className="about-content">
          <h2>About Our Flower Shop</h2>
          <p>
            Welcome to Bloom & Bliss! We believe that
            flowers make every moment special. Our beautiful
            flower collections bring happiness, love and
            freshness to your life.
          </p>
          <p>
            From lovely roses to beautiful lavender,
            we bring nature's beauty right to your door.
          </p>
          <button>Learn More</button>
        </div>
      </section>

      <section className="why-us">
        <h2>Why Choose Us?</h2>
        <p>Fresh Flowers | Beautiful Designs | Fast Delivery</p>
      </section>

      <section className="contact" id="contact">
        <h2>Contact Us</h2>
        <p>Email: bloomandbliss@example.com</p>
        <p>Phone: 9876543210</p>
      </section>

      <footer>
        <p>© 2026 Bloom & Bliss. All Rights Reserved.</p>
      </footer>
    </>
  )
}

export default App
