/*=========================================
LUXE BEAUTY — HOME.JS
Homepage-specific interactions
(kept separate from script.js so this page
never depends on the camera/try-on/modal
elements that only exist on lips.html)
=========================================*/

const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");
const cartItems = document.querySelector(".cart-items");
const cartTotal = document.querySelector(".cart-footer h3");
const bagIcon = document.querySelector(".fa-bag-shopping");

const loginPopup = document.getElementById("loginPopup");
const closeLogin = document.querySelector(".close-login");
const heartIcon = document.querySelector(".fa-heart");

const searchIcon = document.querySelector(".fa-magnifying-glass");

let cart = [];

/*=========================================
ADD TO CART
=========================================*/

document.querySelectorAll(".product-info button").forEach(button => {

    button.addEventListener("click", (e) => {

        e.stopPropagation();

        const card = button.closest(".product-card");
        const title = card.querySelector("h3").innerText;
        const price = card.querySelector("h4").innerText;
        const image = card.querySelector("img").src;

        cart.push({ title, price, image });

        updateCart();

        if (cartSidebar) cartSidebar.classList.add("active");

    });

});

function updateCart() {

    if (!cartItems) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div style="display:flex;gap:15px;align-items:center;margin-bottom:20px;">
                <img src="${item.image}" style="width:70px;height:70px;object-fit:cover;border-radius:10px;">
                <div>
                    <h4>${item.title}</h4>
                    <p>${item.price}</p>
                    <button class="remove-btn" data-index="${index}">Remove</button>
                </div>
            </div>
        `;

        cartItems.appendChild(div);

        total += parseInt(item.price.replace("₹", ""));

    });

    if (cartTotal) cartTotal.innerHTML = `Total : ₹${total}`;

    document.querySelectorAll(".remove-btn").forEach(btn => {

        btn.addEventListener("click", () => {

            cart.splice(btn.dataset.index, 1);
            updateCart();

        });

    });

    updateCartCount();

}

function updateCartCount() {

    if (!bagIcon) return;

    let count = document.querySelector(".cart-count");

    if (!count) {

        count = document.createElement("span");
        count.className = "cart-count";
        count.style.position = "absolute";
        count.style.top = "-8px";
        count.style.right = "-8px";
        count.style.background = "crimson";
        count.style.color = "#fff";
        count.style.width = "20px";
        count.style.height = "20px";
        count.style.borderRadius = "50%";
        count.style.display = "flex";
        count.style.alignItems = "center";
        count.style.justifyContent = "center";
        count.style.fontSize = "11px";

        bagIcon.parentElement.style.position = "relative";
        bagIcon.parentElement.appendChild(count);

    }

    count.innerHTML = cart.length;

}

/*=========================================
CART SIDEBAR OPEN / CLOSE
=========================================*/

if (bagIcon) {
    bagIcon.addEventListener("click", () => cartSidebar.classList.add("active"));
}

if (closeCart) {
    closeCart.addEventListener("click", () => cartSidebar.classList.remove("active"));
}

/*=========================================
LOGIN POPUP
=========================================*/

if (heartIcon) {
    heartIcon.addEventListener("click", () => loginPopup.style.display = "flex");
}

if (closeLogin) {
    closeLogin.addEventListener("click", () => loginPopup.style.display = "none");
}

window.addEventListener("click", (e) => {
    if (e.target === loginPopup) loginPopup.style.display = "none";
});

/*=========================================
SEARCH
=========================================*/

if (searchIcon) {

    searchIcon.addEventListener("click", () => {

        const keyword = prompt("Search Luxe Beauty");

        if (keyword) alert("Searching for: " + keyword);

    });

}

/*=========================================
SHADE QUIZ CTA
=========================================*/

const quizBtn = document.getElementById("quizBtn");

if (quizBtn) {

    quizBtn.addEventListener("click", () => {

        alert("Our full shade quiz is coming soon! For now, explore live shades on the Lip Collection page.");

        window.location.href = "lips.html#tryon";

    });

}

/*=========================================
NEWSLETTER
=========================================*/

const newsletterBtn = document.querySelector(".newsletter button");

if (newsletterBtn) {

    newsletterBtn.addEventListener("click", () => {

        const email = document.querySelector(".newsletter input");

        if (email.value === "") {
            alert("Please enter your email.");
            return;
        }

        if (!email.value.includes("@")) {
            alert("Enter a valid email.");
            return;
        }

        alert("Thank you for subscribing!");

        email.value = "";

    });

}

/*=========================================
SMOOTH SCROLL FOR IN-PAGE LINKS
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const targetId = this.getAttribute("href");

        if (targetId.length < 2) return;

        const target = document.querySelector(targetId);

        if (target) {

            e.preventDefault();

            target.scrollIntoView({ behavior: "smooth" });

        }

    });

});

/*=========================================
ACTIVE NAV LINK
=========================================*/

document.querySelectorAll("nav ul li a").forEach(link => {

    link.addEventListener("click", () => {

        document.querySelectorAll("nav ul li a").forEach(a => a.classList.remove("active"));

        link.classList.add("active");

    });

});

/*=========================================
SCROLL REVEAL
=========================================*/

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) entry.target.classList.add("show");

    });

}, { threshold: .2 });

document.querySelectorAll("section").forEach(section => {

    section.classList.add("fade-up");

    observer.observe(section);

});

/*=========================================
NAVBAR BACKGROUND ON SCROLL
=========================================*/

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    navbar.style.background = window.scrollY > 100 ? "#ffffffee" : "rgba(255,255,255,.75)";

});

/*=========================================
BACK TO TOP
=========================================*/

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

Object.assign(topBtn.style, {
    position: "fixed",
    bottom: "30px",
    right: "30px",
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    border: "none",
    background: "#b63a5b",
    color: "#fff",
    fontSize: "22px",
    cursor: "pointer",
    display: "none",
    zIndex: "5000"
});

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    topBtn.style.display = window.scrollY > 500 ? "block" : "none";

});

topBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

/*=========================================
END OF HOME.JS
=========================================*/