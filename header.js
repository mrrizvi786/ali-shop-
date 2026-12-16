
(() => {
  const header = `
    <div class="ac-topbar">
      Discover your favourite local shops – all in one place!
    </div>

    <header class="ac-header">
      <a href="index.html" class="ac-logo">
        Abby's <span>Collection</span>
      </a>

      <form class="ac-search" action="shop.html">
        <input type="search" name="q"
          placeholder="Search products, brands and shops...">
        <button type="submit">Search</button>
      </form>

      <div class="ac-links">
        <a href="orders.html">My Orders</a>
        <a href="cart.html">🛒 Cart</a>
        <button class="ac-logout" onclick="logoutUser()">Logout</button>
      </div>
    </header>

    <nav class="ac-nav">
      <a href="index.html">Home</a>
      <a href="shop.html">All Products</a>
      <a href="shop.html?category=Fashion">Fashion</a>
      <a href="shop.html?category=Electronics">Electronics</a>
      <a href="shop.html?category=Home">Home & Living</a>
      <a href="shop.html?category=Beauty">Beauty</a>
      <a href="shop.html?category=Footwear">Footwear</a>
      <a href="shop.html?category=Grocery">Grocery</a>
      <a href="shops.html">Local Shops</a>
      <a href="sell-with-us.html">Sell With Us</a>
    </nav>
  `;

  const footer = `
    <footer class="ac-footer">
      <div class="ac-footer-inner">
        <div>
          <div class="ac-logo" style="color:white">
            Abby's <span>Collection</span>
          </div>
          <p>Your local marketplace. Shop local, grow local.</p>
        </div>

        <div>
          <strong>Explore</strong>
          <p><a href="shop.html">All Products</a></p>
          <p><a href="shops.html">Local Shops</a></p>
          <p><a href="cart.html">Shopping Cart</a></p>
        </div>

        <div>
          <strong>For Sellers</strong>
          <p><a href="sell-with-us.html">Sell With Us</a></p>
          <p><a href="seller-dashboard.html">Seller Dashboard</a></p>
        </div>

        <div>
          <strong>Account</strong>
          <p><a href="orders.html">My Orders</a></p>
          <p><a href="#" onclick="logoutUser();return false;">Logout</a></p>
        </div>
      </div>

      <div class="ac-footer-bottom">
        © 2026 Abby's Collection. All rights reserved.
      </div>
    </footer>
  `;

  document.addEventListener("DOMContentLoaded", () => {
    const headerElement = document.getElementById("site-header");
    const footerElement = document.getElementById("site-footer");

    if (headerElement) headerElement.innerHTML = header;
    if (footerElement) footerElement.innerHTML = footer;
  });
})();
