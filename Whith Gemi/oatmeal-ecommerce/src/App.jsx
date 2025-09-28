import './App.css'
import ProductCard from './ProductCard';
import FAQItem from './FAQItem';

const products = [
  {
    id: 1,
    title: "Pineapple Oatmeal",
    price: 9.99,
    weight: "500g",
    stars: 4,
    reviews: 12,
    image: '/images/ananas-ch-416x374.jpg',
  },
  {
    id: 2,
    title: "Berry Blast Oatmeal",
    price: 10.49,
    weight: "500g",
    stars: 5,
    reviews: 25,
    image: '/images/b3-416x374.jpg',
  },
  {
    id: 3,
    title: "Biscuit Crunch Oatmeal",
    price: 8.79,
    weight: "400g",
    stars: 3,
    reviews: 8,
    image: '/images/bisc2-1024x922.jpg',
  },
  {
    id: 4,
    title: "Almond Delight Oatmeal",
    price: 11.29,
    weight: "550g",
    stars: 5,
    reviews: 30,
    image: '/images/migdale.jpg',
  },
  {
    id: 5,
    title: "Papaya Power Oatmeal",
    price: 9.99,
    weight: "450g",
    stars: 4,
    reviews: 15,
    image: '/images/papaya.jpg',
  },
  {
    id: 6,
    title: "Prune Perfection Oatmeal",
    price: 8.99,
    weight: "500g",
    stars: 4,
    reviews: 10,
    image: '/images/prune2-416x374.jpg',
  },
  {
    id: 7,
    title: "Butter Bliss Oatmeal",
    price: 10.99,
    weight: "500g",
    stars: 4,
    reviews: 20,
    image: '/images/unt.jpg',
  },
  {
    id: 8,
    title: "Mystery Mix Oatmeal",
    price: 9.49,
    weight: "480g",
    stars: 3,
    reviews: 7,
    image: '/images/Untitled-1234-416x374.jpg',
  },
];

const faqs = [
  {
    id: 1,
    question: "What are your shipping options?",
    answer: "We offer standard and express shipping. Standard shipping takes 3-5 business days, while express shipping takes 1-2 business days.",
  },
  {
    id: 2,
    question: "Do you offer international shipping?",
    answer: "Currently, we only ship within the country. We are working on expanding our shipping options soon!",
  },
  {
    id: 3,
    question: "What is your return policy?",
    answer: "You can return any unopened product within 30 days of purchase for a full refund. Please see our full return policy for more details.",
  },
  {
    id: 4,
    question: "Are your products gluten-free?",
    answer: "Some of our products are gluten-free, clearly marked on their packaging. Please check the product description for specific dietary information.",
  },
];

function App() {

  return (
    <div className="App">
      <header className="App-header">
        <h1>Oatmeal Delights</h1>
        <nav>
          <button>Cart</button>
          <button>Register</button>
        </nav>
      </header>

      <main>
        <section id="products">
          <h2>Our Products</h2>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section id="map">
          <h2>Find Us</h2>
          <div className="map-container">
            <iframe
              src="https://maps.google.com/maps?q=Soseaua%20Giurgiului%20230,%20sector%204,%20Bucuresti&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </section>

        <section id="instagram">
          <h2>#ohvaz_ro</h2>
          <div className="instagram-feed-placeholder">
            <p>Follow us on Instagram for more!</p>
            <a href="https://www.instagram.com/ohvaz_ro/" target="_blank" rel="noopener noreferrer" className="instagram-link">
            </a>
          </div>
        </section>

        <section id="faq">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((faq) => (
              <FAQItem key={faq.id} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </section>

        <section id="newsletter">
          <h2>Stay Updated</h2>
          <div className="newsletter-form-container">
            <p>Sign up for our newsletter to receive the latest updates and special offers!</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email" aria-label="Email address" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; 2025 Oatmeal Delights. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
