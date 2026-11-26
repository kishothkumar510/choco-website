import { useEffect, useMemo, useState } from "react";

const categories = [
  { name: "Chocolate", image: "/images/chocolate2.jpg", description: "Rich bars and silky truffles" },
  { name: "Cakes", image: "/images/cake.jpg", description: "Celebration cakes, made to share" },
  { name: "Cupcakes", image: "/images/chocolate3.jpg", description: "Little cakes with big personality" },
];

const products = [
  { id: 1, name: "Dark chocolate", category: "Chocolate", price: 49.99, image: "/images/chocolate2.jpg", note: "Deep cocoa with a delicate crunch" },
  { id: 2, name: "Raspberry truffle", category: "Chocolate", price: 54.99, image: "/images/chocolate1.jpg", note: "Dark chocolate, bright berry notes" },
  { id: 3, name: "Milk chocolate bar", category: "Chocolate", price: 44.99, image: "/images/chocolate2.jpg", note: "Smooth, creamy and comforting" },
  { id: 4, name: "Chocolate celebration cake", category: "Cakes", price: 89.99, image: "/images/cake.jpg", note: "Layers of rich chocolate sponge" },
  { id: 5, name: "Chocolate cream cake", category: "Cakes", price: 94.99, image: "/images/cake.jpg", note: "A soft crumb with chocolate cream" },
  { id: 6, name: "Berry chocolate cake", category: "Cakes", price: 99.99, image: "/images/cake.jpg", note: "Chocolate cake with berry filling" },
  { id: 7, name: "Chocolate cupcake", category: "Cupcakes", price: 39.99, image: "/images/chocolate3.jpg", note: "Chocolate sponge and whipped icing" },
  { id: 8, name: "Mocha cupcake", category: "Cupcakes", price: 49.99, image: "/images/chocolate3.jpg", note: "Chocolate, coffee and cocoa" },
  { id: 9, name: "Berry cream cupcake", category: "Cupcakes", price: 49.99, image: "/images/chocolate3.jpg", note: "Light cream with a berry finish" },
];

const money = (amount) => `Rs. ${amount.toFixed(2)}`;

function readSavedCart() {
  const savedCart = window.localStorage.getItem("chocoshop-cart");
  if (!savedCart) return [];

  let parsedCart;
  try {
    parsedCart = JSON.parse(savedCart);
  } catch (error) {
    console.error("Could not parse the saved ChocoShop cart.", error);
    return [];
  }

  if (!Array.isArray(parsedCart)) {
    console.error("The saved ChocoShop cart is not an array.");
    return [];
  }
  return parsedCart;
}

function Logo({ footer = false }) {
  return (
    <a className={footer ? "brand footer-brand" : "brand"} href="#home" aria-label="ChocoShop home">
      <img src="/logo.svg" alt="" />
      <span>choco<span className="brand-light">shop</span></span>
    </a>
  );
}

function App() {
  const [cart, setCart] = useState(readSavedCart);
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState("shop");
  const [authMode, setAuthMode] = useState("Login");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    window.localStorage.setItem("chocoshop-cart", JSON.stringify(cart));
  }, [cart]);

  const visibleProducts = useMemo(
    () => category === "All" ? products : products.filter((product) => product.category === category),
    [category],
  );
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const grandTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  function addToCart(product) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);
      return existing
        ? currentCart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...currentCart, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(productId, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) => item.id === productId ? { ...item, quantity: item.quantity + amount } : item)
        .filter((item) => item.quantity > 0),
    );
  }

  function showShop() {
    setPage("shop");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showCart() {
    setPage("cart");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showCategory(name) {
    setCategory(name);
    setPage("shop");
    setMenuOpen(false);
    window.setTimeout(() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }), 0);
  }

  function checkout() {
    if (cart.length === 0) {
      window.alert("Your cart is empty. Add something delicious first.");
      return;
    }
    setCart([]);
    setPage("success");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleAuthSubmit(event) {
    event.preventDefault();
    window.alert(`${authMode} form submitted. Connect an authentication service to enable accounts.`);
    event.currentTarget.reset();
  }

  return (
    <>
      <header className="site-header">
        <Logo />
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? "×" : "☰"}
        </button>
        <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Main navigation">
          <a href="#home" onClick={showShop}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
          <a href="#account" onClick={() => setMenuOpen(false)}>Account</a>
          <button className="cart-link" onClick={showCart}>Cart <span>{itemCount}</span></button>
        </nav>
      </header>

      {page === "success" ? (
        <main className="success-page">
          <div className="success-card">
            <span className="success-icon">✓</span>
            <p className="eyebrow">ORDER RECEIVED</p>
            <h1>Sweet moments ahead.</h1>
            <p>Thank you for shopping with ChocoShop. Your order has been confirmed.</p>
            <button className="button button-dark" onClick={showShop}>Back to the shop</button>
          </div>
        </main>
      ) : page === "cart" ? (
        <main className="cart-page">
          <div className="section-heading">
            <p className="eyebrow">YOUR GOODIES</p>
            <h1>Shopping cart</h1>
          </div>
          {cart.length === 0 ? (
            <div className="empty-cart">
              <span className="empty-icon">♡</span>
              <h2>Your cart is waiting for chocolate.</h2>
              <p>Find a new favourite and it will be right here.</p>
              <button className="button button-dark" onClick={showShop}>Explore treats</button>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                {cart.map((item) => (
                  <article className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-info">
                      <p className="eyebrow">{item.category}</p>
                      <h2>{item.name}</h2>
                      <p>{money(item.price)} each</p>
                    </div>
                    <div className="quantity-control">
                      <button onClick={() => changeQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => changeQuantity(item.id, 1)} aria-label={`Add one ${item.name}`}>+</button>
                    </div>
                    <strong>{money(item.price * item.quantity)}</strong>
                    <button className="remove-button" onClick={() => changeQuantity(item.id, -item.quantity)}>Remove</button>
                  </article>
                ))}
              </div>
              <aside className="order-summary">
                <p className="eyebrow">ORDER SUMMARY</p>
                <h2>Almost yours</h2>
                <div className="summary-row"><span>Subtotal</span><strong>{money(grandTotal)}</strong></div>
                <div className="summary-row"><span>Delivery</span><span>Calculated at checkout</span></div>
                <div className="summary-total"><span>Total</span><strong>{money(grandTotal)}</strong></div>
                <button className="button button-dark full-button" onClick={checkout}>Place order</button>
                <button className="text-button" onClick={showShop}>Continue shopping</button>
              </aside>
            </div>
          )}
        </main>
      ) : (
        <main>
          <section className="hero" id="home">
            <div className="hero-content">
              <p className="eyebrow">A LITTLE JOY, WRAPPED IN CHOCOLATE</p>
              <h1>Make life<br />a little sweeter.</h1>
              <p>Thoughtful treats, rich cocoa and the kind of moments worth slowing down for.</p>
              <a className="button button-light" href="#categories">Explore the shop <span>↗</span></a>
            </div>
            <div className="hero-caption"><span>Small batch</span><span>Made with love</span></div>
          </section>

          <section className="intro section-wrap" id="about">
            <div>
              <p className="eyebrow">A CHOCOLATE KIND OF DAY</p>
              <h2>Made for sharing.<br /><em>Or not.</em></h2>
            </div>
            <p className="intro-copy">At ChocoShop, every treat starts with a love of good chocolate. From silky bars to freshly baked cakes and cupcakes, we make little luxuries for everyday celebrations.</p>
          </section>

          <section className="categories section-wrap" id="categories">
            <div className="section-title">
              <p className="eyebrow">FIND A LITTLE SOMETHING</p>
              <h2>Shop by category</h2>
            </div>
            <div className="category-grid">
              {categories.map((item) => (
                <button className="category-card" key={item.name} onClick={() => showCategory(item.name)}>
                  <img src={item.image} alt={`${item.name} treats`} />
                  <span className="category-card-shade" />
                  <span className="category-card-text">
                    <span className="category-label">EXPLORE</span>
                    <strong>{item.name}</strong>
                    <span>{item.description}</span>
                  </span>
                  <span className="category-arrow" aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
          </section>

          <section className="collection section-wrap" id="products">
            <div className="collection-header">
              <div>
                <p className="eyebrow">A BOX FULL OF HAPPINESS</p>
                <h2>{category === "All" ? "Find your favourite" : `Our ${category.toLowerCase()}`}</h2>
              </div>
              <div className="category-tabs" aria-label="Filter products">
                {["All", ...categories.map((item) => item.name)].map((item) => (
                  <button className={category === item ? "category-tab active" : "category-tab"} key={item} onClick={() => setCategory(item)}>{item}</button>
                ))}
              </div>
            </div>
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image"><img src={product.image} alt={product.name} /><span className="product-category">{product.category}</span></div>
                  <div className="product-details">
                    <div><h3>{product.name}</h3><p>{product.note}</p></div>
                    <div className="product-buy"><strong>{money(product.price)}</strong><button onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}>+</button></div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="quote-band">
            <p className="eyebrow">THE SIMPLE THINGS</p>
            <h2>Good chocolate.<br /><em>Good company.</em></h2>
            <a href="#products">Browse our treats <span>→</span></a>
          </section>

          <section className="account-section section-wrap" id="account">
            <div className="account-copy">
              <p className="eyebrow">LET'S KEEP IN TOUCH</p>
              <h2>Welcome to<br /><em>the sweet side.</em></h2>
              <p>Sign in or create an account to stay close to the latest from our kitchen.</p>
            </div>
            <form className="account-form" onSubmit={handleAuthSubmit}>
              <div className="auth-tabs">
                {["Login", "Signup"].map((mode) => (
                  <button type="button" className={authMode === mode ? "auth-tab active" : "auth-tab"} key={mode} onClick={() => setAuthMode(mode)}>{mode}</button>
                ))}
              </div>
              {authMode === "Signup" && <label>Full name<input name="name" type="text" placeholder="Your name" required /></label>}
              <label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label>
              <label>Password<input name="password" type="password" placeholder="At least 6 characters" minLength="6" required /></label>
              <button className="button button-dark full-button" type="submit">{authMode === "Login" ? "Sign in" : "Create account"}</button>
              <p className="form-note">Demo form only — account details aren't sent or saved.</p>
            </form>
          </section>
        </main>
      )}

      <footer className="site-footer">
        <Logo footer />
        <p>Made with care, and a little extra cocoa.</p>
        <span>© 2026 ChocoShop</span>
      </footer>
    </>
  );
}

export default App;