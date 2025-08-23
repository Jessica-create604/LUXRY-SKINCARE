const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

dropdownToggles.forEach(toggle => {
  toggle.addEventListener('click', function(e) {
    e.preventDefault(); // prevent jump
    const parent = this.parentElement;
    parent.classList.toggle('open');
  });
});


 let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function updateCartPopup() {
      const popup = document.getElementById("cart-popup");
      const cartItemsDiv = document.getElementById("cart-items");
      const cartTotal = document.getElementById("cart-total");

      cartItemsDiv.innerHTML = "";
      let total = 0;
      cart.forEach((item, index) => {
        total += item.price;
        cartItemsDiv.innerHTML += `
          <div class="cart-item">
            ${item.name} - ₦${item.price.toLocaleString()}
            <button onclick="removeFromCart(${index})">x</button>
          </div>`;
      });

      cartTotal.innerText = total.toLocaleString();
      popup.style.display = cart.length > 0 ? "block" : "none";
    }

    function removeFromCart(index) {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartPopup();
    }

    document.querySelectorAll(".add-to-cart").forEach(btn => {
      btn.addEventListener("click", function() {
        const name = this.dataset.name;
        const price = parseInt(this.dataset.price);
        cart.push({ name, price });
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartPopup();
        this.innerText = "Added to Cart";
      });
    });

    document.querySelectorAll(".buy-now").forEach(btn => {
      btn.addEventListener("click", function() {
        cart = [{ name: this.dataset.name, price: parseInt(this.dataset.price) }];
        localStorage.setItem("cart", JSON.stringify(cart));
        window.location.href = "checkout.html";
      });
    });

    updateCartPopup();

    document.getElementById("closeCart").addEventListener("click", function() {
  document.getElementById("cart-popup").style.display = "none";
});

