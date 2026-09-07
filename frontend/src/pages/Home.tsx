function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">WELCOME TO HANDSON</span>

          <h1>
            Everything you need.
            <span> One place.</span>
          </h1>

          <p>
            Discover products you love, manage your purchases effortlessly,
            and enjoy a simple shopping experience built around you.
          </p>

          <div className="hero-actions">
            <a href="/shop" className="hero-primary-button">
              Shop Now
            </a>

            <a href="/categories" className="hero-secondary-button">
              Explore Categories
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-circle">H</div>

            <h3>Shop smarter.</h3>

            <p>
              Simple products. Simple experience. Built for everyday life.
            </p>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <span className="feature-icon">🛍️</span>
          <div>
            <h3>Curated Products</h3>
            <p>Quality products selected for you.</p>
          </div>
        </div>

        <div className="feature">
          <span className="feature-icon">⚡</span>
          <div>
            <h3>Simple Experience</h3>
            <p>Fast and effortless shopping.</p>
          </div>
        </div>

        <div className="feature">
          <span className="feature-icon">🔒</span>
          <div>
            <h3>Secure Account</h3>
            <p>Your profile and orders stay protected.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;