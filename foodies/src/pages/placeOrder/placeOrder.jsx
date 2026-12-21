import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { StoreContext } from '../../context/storeContext.jsx';
import './placeOrder.css';

const PlaceOrder = () => {
  const { foodList, foodListError, isFoodListLoading, quantities } =
    useContext(StoreContext);
  const [delivery, setDelivery] = useState('standard');
  const [notice, setNotice] = useState('');

  const cartItems = foodList.filter((food) => quantities[food.id] > 0);
  const subtotal = cartItems.reduce(
    (sum, food) => sum + food.price * quantities[food.id],
    0,
  );
  const shipping = subtotal === 0 ? 0 : delivery === 'express' ? 59 : 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const handleSubmit = (event) => {
    event.preventDefault();
    setNotice(
      'Your details are ready. Online order submission is not connected yet.',
    );
  };

  if (isFoodListLoading) {
    return (
      <main className="checkout-page">
        <div className="checkout-container checkout-message">
          <p>Loading your order…</p>
        </div>
      </main>
    );
  }

  if (foodListError) {
    return (
      <main className="checkout-page">
        <div className="checkout-container checkout-message">
          <h1>We couldn’t load your order</h1>
          <p>Please try again in a moment.</p>
          <Link className="checkout-link" to="/cart">
            Return to cart
          </Link>
        </div>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="checkout-page">
        <div className="checkout-container checkout-message">
          <span className="checkout-empty-icon" aria-hidden="true">
            <i className="bi bi-bag" />
          </span>
          <h1>Your basket is waiting</h1>
          <p>Add something delicious before heading to checkout.</p>
          <Link className="checkout-primary-link" to="/explore">
            Explore the menu
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <header className="checkout-header">
          <div>
            <p className="checkout-eyebrow">FOODIES / CHECKOUT</p>
            <h1>Almost there.</h1>
            <p className="checkout-subtitle">
              A few details and we’ll get your favorites on their way.
            </p>
          </div>
          <div className="checkout-secure">
            <i className="bi bi-shield-lock" aria-hidden="true" />
            Secure checkout
          </div>
        </header>

        <div className="checkout-progress" aria-label="Checkout progress">
          <span className="checkout-progress-step is-complete">
            <span>1</span> Cart
          </span>
          <span className="checkout-progress-line" />
          <span className="checkout-progress-step is-current">
            <span>2</span> Delivery &amp; payment
          </span>
          <span className="checkout-progress-line" />
          <span className="checkout-progress-step">
            <span>3</span> Confirmation
          </span>
        </div>

        <form className="checkout-layout" onSubmit={handleSubmit}>
          <div className="checkout-form-column">
            <section className="checkout-card">
              <div className="checkout-section-heading">
                <div>
                  <h2>Delivery details</h2>
                  <p>Where should we bring your order?</p>
                </div>
              </div>

              <div className="checkout-fields">
                <label className="checkout-field">
                  <span>First name</span>
                  <input
                    autoComplete="given-name"
                    name="firstName"
                    placeholder="e.g. Alex"
                    required
                  />
                </label>
                <label className="checkout-field">
                  <span>Last name</span>
                  <input
                    autoComplete="family-name"
                    name="lastName"
                    placeholder="e.g. Morgan"
                    required
                  />
                </label>
                <label className="checkout-field">
                  <span>Email address</span>
                  <input
                    autoComplete="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    type="email"
                  />
                </label>
                <label className="checkout-field">
                  <span>Phone number</span>
                  <input
                    autoComplete="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    required
                    type="tel"
                  />
                </label>
                <label className="checkout-field checkout-field-wide">
                  <span>Street address</span>
                  <input
                    autoComplete="street-address"
                    name="address"
                    placeholder="House number and street"
                    required
                  />
                </label>
                <label className="checkout-field">
                  <span>Apartment, suite <small>(optional)</small></span>
                  <input
                    autoComplete="address-line2"
                    name="apartment"
                    placeholder="Floor, flat, etc."
                  />
                </label>
                <label className="checkout-field">
                  <span>City</span>
                  <input
                    autoComplete="address-level2"
                    name="city"
                    placeholder="Your city"
                    required
                  />
                </label>
                <label className="checkout-field">
                  <span>State</span>
                  <input
                    autoComplete="address-level1"
                    name="state"
                    placeholder="Your state"
                    required
                  />
                </label>
                <label className="checkout-field">
                  <span>PIN code</span>
                  <input
                    autoComplete="postal-code"
                    inputMode="numeric"
                    name="postalCode"
                    placeholder="6-digit PIN code"
                    required
                  />
                </label>
                <label className="checkout-field checkout-field-wide">
                  <span>Delivery instructions <small>(optional)</small></span>
                  <textarea
                    name="instructions"
                    placeholder="Anything we should know?"
                    rows="3"
                  />
                </label>
              </div>
            </section>
            <section className="checkout-card">
              <div className="checkout-section-heading">
                <div>
                  <h2>Payment method</h2>
                  <p>Payment options will be confirmed when ordering is enabled.</p>
                </div>
              </div>
              <div className="checkout-payment-note">
                <i className="bi bi-wallet2" aria-hidden="true" />
                <span>Pay online or choose cash on delivery</span>
                <i className="bi bi-chevron-right" aria-hidden="true" />
              </div>
            </section>
          </div>

          <aside className="checkout-summary">
            <div className="checkout-summary-heading">
              <div>
                <p className="checkout-eyebrow">YOUR ORDER</p>
                <h2>Order summary</h2>
              </div>
              <span className="checkout-item-count">
                {cartItems.reduce(
                  (count, food) => count + quantities[food.id],
                  0,
                )}{' '}
                items
              </span>
            </div>

            <div className="checkout-items">
              {cartItems.map((food) => (
                <div className="checkout-item" key={food.id}>
                  <img src={food.imageUrl} alt={food.name} />
                  <div className="checkout-item-details">
                    <strong>{food.name}</strong>
                    <span>Qty {quantities[food.id]}</span>
                  </div>
                  <strong className="checkout-item-price">
                    ₹{(food.price * quantities[food.id]).toFixed(2)}
                  </strong>
                </div>
              ))}
            </div>

            <div className="checkout-totals">
              <div>
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div>
                <span>Delivery</span>
                <span>₹{shipping.toFixed(2)}</span>
              </div>
              <div>
                <span>Taxes</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="checkout-total">
                <strong>Total</strong>
                <strong>₹{total.toFixed(2)}</strong>
              </div>
            </div>

            <button className="checkout-submit" type="submit">
              Place order <i className="bi bi-arrow-right" aria-hidden="true" />
            </button>
            <p className="checkout-submit-note">
              <i className="bi bi-lock" aria-hidden="true" />
              Your details stay safe and secure.
            </p>
            {notice && (
              <p className="checkout-notice" role="status">
                {notice}
              </p>
            )}
            <Link className="checkout-back-link" to="/cart">
              <i className="bi bi-arrow-left" aria-hidden="true" />
              Back to cart
            </Link>
          </aside>
        </form>
      </div>
    </main>
  );
};

export default PlaceOrder;
