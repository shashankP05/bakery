import './App.css';
import { motion } from 'framer-motion';

export default function App() {
  // Featured items
const items = [
  {
    title: 'Sourdough Loaf',
    price: '$6.50',
    desc: 'Crusty, tangy classic.',
    img: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=1200&auto=format&fit=crop',
    badge: 'Fresh',
  },
  {
    title: 'Chocolate Croissant',
    price: '$3.00',
    desc: 'Flaky, buttery layers.',
    img: 'https://images.unsplash.com/photo-1718897266401-6a507b0f2365?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    badge: 'Bestseller',
  },
  {
    title: 'Cinnamon Roll',
    price: '$3.50',
    desc: 'Warm spice + icing.',
    img: 'https://images.unsplash.com/photo-1593872570782-6c6e7069e67e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Strawberry Tart',
    price: '$4.50',
    desc: 'Fresh fruit on cream.',
    img: 'https://images.unsplash.com/photo-1503485838016-53579610c389?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    badge: 'Seasonal',
  },
];




  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <div className="brand">Sweet crumbs</div>
          <nav className="nav-links">
            <a href="#menu">Menu</a>
            <a href="#about">About</a>
            <a className="btn btn-primary" href="#order">Order</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-split">
            <div className="hero-copy">
              <div className="badge">Since 2012 • Family Bakery</div>
              <motion.h1 className="hero-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                Freshly Baked Daily
              </motion.h1>
              <motion.p className="hero-subtitle" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}>
                Delicious treats made with love
              </motion.p>
              <motion.div className="hero-cta" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                <a className="btn btn-primary" href="#menu">View Menu</a>
                <a className="btn btn-secondary" href="#order">Order Now</a>
              </motion.div>
            </div>
            <div className="hero-visual">
              <img
                src="https://cdn.pixabay.com/photo/2016/11/29/04/17/bread-1867208_1280.jpg"
                alt="Freshly baked artisan bread and pastries"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1519733870-f96bef9bc85f?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
                }}
              />
            </div>
          </div>
        </section>

  <div className="divider" aria-hidden="true"></div>

        {/* About Sweet Crumbs (moved before menu) */}
        <section id="about" className="section">
          <motion.div
            className="container about"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-text">
              <h2>About Sweet Crumbs</h2>
              <p>
               Our family-run bakery is all about honest ingredients, patient methods, and the joy of small-batch baking. Each morning begins with fresh sourdough, and the day carries on with flaky pastries and seasonal treats—always made from scratch, always baked fresh.

Whether you’re picking up a daily loaf, indulging in something sweet, or planning a celebration, we’ll craft breads, cakes, and tarts that bring people together.
              </p>
              <p>
                Visit us for a warm loaf or order ahead for celebrations custom cakes and tarts available.
              </p>
            </div>
            <div className="about-media">
              <img
                src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1200&auto=format&fit=crop"
                alt="Baker shaping dough"
              />
            </div>
          </motion.div>
        </section>

        {/* Featured items grid */}
        <section id="menu" className="section">
          <div className="container">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              Customer Favorites
            </motion.h2>
            <div className="pills" role="tablist" aria-label="Categories">
              <button type="button" className="pill active">All</button>
              <button type="button" className="pill">Breads</button>
              <button type="button" className="pill">Pastries</button>
              <button type="button" className="pill">Cakes</button>
            </div>
            <div className="grid">
              {items.map((item, idx) => (
                <motion.article
                  className="card"
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <div className="card-media">
                    <img
                      src={item.img}
                      alt={item.title}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1600&auto=format&fit=crop';
                      }}
                    />
                    {item.badge && <span className="chip">{item.badge}</span>}
                    <span className="chip chip-price">{item.price}</span>
                    <div className="title-overlay">
                      <h3>{item.title}</h3>
                    </div>
                  </div>
                  <div className="card-body">
                    <p className="card-meta">{item.desc}</p>
                    <a className="more" href="#menu" aria-label={`Learn more about ${item.title}`}>Learn more →</a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <div className="divider" aria-hidden="true"></div>

        {/* Testimonials */}
        <section id="testimonials" className="section alt">
          <motion.div
            className="container testimonials"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h2>What Our Customers Say</h2>
            <div className="testi-grid">
              {[
                {
                  name: 'Amelia R.',
                  quote: 'Best sourdough in town — crusty outside, soft inside!',
                  avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop',
                },
                {
                  name: 'Noah P.',
                  quote: 'The chocolate croissants are dangerously good. Flaky and rich!',
                  avatar: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop',
                },
                {
                  name: 'Sofia M.',
                  quote: 'Friendly staff and amazing cinnamon rolls — my weekend treat.',
                  avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                },
              ].map((t, i) => (
                <motion.blockquote
                  key={t.name}
                  className="testi-card"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <div className="stars" aria-hidden="true">★★★★★</div>
                  <p>“{t.quote}”</p>
                  <div className="author">
                    <img src={t.avatar} alt={t.name} />
                    <span>{t.name}</span>
                  </div>
                </motion.blockquote>
              ))}
            </div>
          </motion.div>
        </section>

        {/* (Removed Custom Orders section as requested) */}

        {/* (Removed duplicate About section) */}

        {/* Order / Contact CTA */}
        <section id="order" className="section">
          <div className="container cta">
            <div className="cta-text">
              <h2>Pre-order for Pickup</h2>
              <p>Call us or send a message—your order will be ready when you arrive.</p>
              <div className="cta-actions">
                <a className="btn btn-primary" href="tel:+1234567890">Call (1**) 4**-7***</a>
                <a className="btn btn-secondary" href="mailto:orders@sweetcrumbs.example">Email Orders</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <div className="foot-brand">Sweet Crumbs Bakery</div>
            <p className="muted">Small-batch breads and pastries baked fresh every morning.</p>
          </div>
          <nav className="foot-links" aria-label="Quick links">
            <a href="#menu">Menu</a>
            <a href="#about">About</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#order">Order</a>
          </nav>
          <div className="foot-meta-wrap">
            <div className="foot-meta">© {new Date().getFullYear()} • 123 Baker St.</div>
            <div className="foot-social" aria-label="social links">
              <a href="#" aria-label="Instagram" title="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5"/>
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" aria-label="Facebook" title="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.1l.9-3H13v-1.5c0-.276.224-.5.5-.5Z" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}