/*=========================================
LUXE BEAUTY
SCRIPT.JS
PART 1
=========================================*/

const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const uploadedImage = document.getElementById("uploadedImage");

const uploadInput = document.getElementById("uploadImage");
const cameraBtn = document.getElementById("cameraBtn");

const shades = document.querySelectorAll(".shade");
const opacitySlider = document.getElementById("opacity");

const modal = document.getElementById("productModal");
const closeModal = document.querySelector(".close-modal");

const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");

const loginPopup = document.getElementById("loginPopup");
const closeLogin = document.querySelector(".close-login");

const cartItems = document.querySelector(".cart-items");
const cartTotal = document.querySelector(".cart-footer h3");

let cart = [];

let selectedColor = "#8B0000";

let opacity = 0.7;

let cameraStream = null;


/*=========================================
OPEN CAMERA
=========================================*/

cameraBtn.addEventListener("click", async () => {

    try{

        cameraStream = await navigator.mediaDevices.getUserMedia({

            video:true

        });

        video.srcObject = cameraStream;

        video.style.display="block";

        uploadedImage.style.display="none";

    }

    catch(err){

        alert("Camera access denied.");

    }

});


/*=========================================
UPLOAD IMAGE
=========================================*/

uploadInput.addEventListener("change",(e)=>{

    const file=e.target.files[0];

    if(!file) return;

    const reader=new FileReader();

    reader.onload=function(event){

        uploadedImage.src=event.target.result;

        uploadedImage.style.display="block";

        video.style.display="none";

    }

    reader.readAsDataURL(file);

});


/*=========================================
SHADE SELECTOR
=========================================*/

function selectShade(colorHex){

    shades.forEach(s=>{

        s.classList.remove("active");

        if(s.dataset.color.toLowerCase() === colorHex.toLowerCase()){

            s.classList.add("active");

            selectedColor = s.dataset.color;

        }

    });

}

shades.forEach(shade=>{

    shade.style.background=shade.dataset.color;

    shade.addEventListener("click",()=>{

        shades.forEach(s=>s.classList.remove("active"));

        shade.classList.add("active");

        selectedColor=shade.dataset.color;

    });

});


/*=========================================
OPACITY
=========================================*/

opacitySlider.addEventListener("input",()=>{

    opacity=opacitySlider.value/100;

});


/*=========================================
PRODUCT MODAL
=========================================*/

const productCards=document.querySelectorAll(".product-card");

const modalTitle=document.getElementById("modalTitle");

const modalPrice=document.getElementById("modalPrice");

const modalImage=document.getElementById("modalImage");


productCards.forEach(card=>{

    card.addEventListener("click",()=>{

        const title=card.querySelector("h3").innerText;

        const price=card.querySelector("h4").innerText;

        const image=card.querySelector("img").src;

        modalTitle.innerText=title;

        modalPrice.innerText=price;

        modalImage.src=image;

        modal.style.display="flex";

    });

});


closeModal.onclick=function(){

    modal.style.display="none";

};


window.addEventListener("click",(e)=>{

    if(e.target===modal){

        modal.style.display="none";

    }

});


/*=========================================
MODAL SHADE SWATCH SELECTION
=========================================*/

document.querySelectorAll(".modal-shades span").forEach(span=>{

    span.addEventListener("click",()=>{

        document.querySelectorAll(".modal-shades span").forEach(s=>s.classList.remove("active"));

        span.classList.add("active");

    });

});


/*=========================================
BUY BUTTON -> ADD TO CART + CHECKOUT
=========================================*/

document.querySelector(".buy-btn").addEventListener("click",()=>{

    cart.push({

        title: modalTitle.innerText,

        price: modalPrice.innerText,

        image: modalImage.src

    });

    updateCart();

    modal.style.display="none";

    cartSidebar.classList.add("active");

    wishlistSidebar.classList.remove("active");

    alert("Added to cart! Redirecting to checkout...");

});
/*=========================================
SCRIPT.JS
PART 2
Shopping Cart • Newsletter • Scroll Effects
=========================================*/


/*=========================================
ADD TO CART
=========================================*/

const addButtons = document.querySelectorAll(".product-info button");

addButtons.forEach(button => {

    button.addEventListener("click",(e)=>{

        e.stopPropagation();

        const card = button.closest(".product-card");

        const title = card.querySelector("h3").innerText;

        const price = card.querySelector("h4").innerText;

        const image = card.querySelector("img").src;

        cart.push({

            title,

            price,

            image

        });

        updateCart();

        cartSidebar.classList.add("active");

        wishlistSidebar.classList.remove("active");

        const originalText = button.innerText;

        button.innerText = "Added ✓";

        button.classList.add("added");

        setTimeout(()=>{

            button.innerText = originalText;

            button.classList.remove("added");

        },1200);

    });

});


/*=========================================
UPDATE CART
=========================================*/

function updateCart(){

    cartItems.innerHTML="";

    let total=0;

    if(cart.length===0){

        cartItems.innerHTML = `<p class="cart-empty">Your cart is empty.</p>`;

    }

    cart.forEach((item,index)=>{

        const div=document.createElement("div");

        div.className="cart-item";

        div.innerHTML=`

            <div style="display:flex;gap:15px;align-items:center;margin-bottom:20px;">

                <img src="${item.image}"
                style="width:70px;height:70px;object-fit:cover;border-radius:10px;">

                <div>

                    <h4>${item.title}</h4>

                    <p>${item.price}</p>

                    <button class="remove-btn"
                    data-index="${index}">
                    Remove
                    </button>

                </div>

            </div>

        `;

        cartItems.appendChild(div);

        total+=parseInt(item.price.replace("₹",""));

    });

    cartTotal.innerHTML=`Total : ₹${total}`;

    document.querySelectorAll(".remove-btn").forEach(btn=>{

        btn.addEventListener("click",()=>{

            cart.splice(btn.dataset.index,1);

            updateCart();

        });

    });

}


/*=========================================
OPEN CART
=========================================*/

document.querySelector(".fa-bag-shopping").addEventListener("click",()=>{

    cartSidebar.classList.add("active");

    wishlistSidebar.classList.remove("active");

});


/*=========================================
CLOSE CART
=========================================*/

closeCart.addEventListener("click",()=>{

    cartSidebar.classList.remove("active");

});


/*=========================================
CHECKOUT
=========================================*/

document.getElementById("checkoutBtn").addEventListener("click",()=>{

    if(cart.length===0){

        alert("Your cart is empty. Add a product first!");

        return;

    }

    alert("Redirecting to secure checkout...");

});


/*=========================================
LOGIN POPUP
=========================================*/

document.getElementById("loginIcon").addEventListener("click",()=>{

    loginPopup.style.display="flex";

});


closeLogin.addEventListener("click",()=>{

    loginPopup.style.display="none";

});


window.addEventListener("click",(e)=>{

    if(e.target===loginPopup){

        loginPopup.style.display="none";

    }

});


/*=========================================
NEWSLETTER
=========================================*/

const newsletterBtn=document.querySelector(".newsletter button");

newsletterBtn.addEventListener("click",()=>{

    const email=document.querySelector(".newsletter input");

    if(email.value===""){

        alert("Please enter your email.");

        return;

    }

    if(!email.value.includes("@")){

        alert("Enter a valid email.");

        return;

    }

    alert("Thank you for subscribing!");

    email.value="";

});


/*=========================================
SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(link=>{

    link.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/*=========================================
HERO BUTTONS -> SHOP COLLECTION / TRY ON
=========================================*/

document.getElementById("shopBtn").addEventListener("click",()=>{

    document.getElementById("products").scrollIntoView({ behavior:"smooth" });

});

document.getElementById("heroTryBtn").addEventListener("click",()=>{

    document.getElementById("tryon").scrollIntoView({ behavior:"smooth" });

});


/*=========================================
SCROLL ANIMATION
=========================================*/

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.2
});


document.querySelectorAll("section").forEach(section=>{

    section.classList.add("fade-up");

    observer.observe(section);

});


/*=========================================
BACK TO TOP
=========================================*/

window.addEventListener("scroll",()=>{

    if(window.scrollY>100){

        document.querySelector(".navbar").style.background="#ffffffee";

    }

    else{

        document.querySelector(".navbar").style.background="rgba(255,255,255,.75)";

    }

});


/*=========================================
BUTTON RIPPLE EFFECT
=========================================*/

document.querySelectorAll("button").forEach(button=>{

    button.addEventListener("click",function(e){

        const ripple=document.createElement("span");

        ripple.className="ripple";

        ripple.style.left=e.offsetX+"px";

        ripple.style.top=e.offsetY+"px";

        this.style.position = this.style.position || "relative";

        this.style.overflow = "hidden";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});
/*=========================================
SCRIPT.JS
PART 3
Final JavaScript
=========================================*/


/*==============================
ACTIVE NAV LINK
==============================*/

const navLinks=document.querySelectorAll("nav ul li a");

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.forEach(item=>{

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


/*==============================
SEARCH ICON
==============================*/

const searchIcon=document.getElementById("searchIcon");

searchIcon.addEventListener("click",()=>{

    const keyword=prompt("Search Lipstick");

    if(keyword){

        alert("Searching for : "+keyword);

    }

});


/*==============================
HOVER EFFECT
==============================*/

document.querySelectorAll(".product-card").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-12px) scale(1.02)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0) scale(1)";

    });

});


/*==============================
IMAGE ZOOM
==============================*/

document.querySelectorAll(".gallery img").forEach(img=>{

    img.addEventListener("click",()=>{

        const overlay=document.createElement("div");

        overlay.style.position="fixed";

        overlay.style.top="0";

        overlay.style.left="0";

        overlay.style.width="100%";

        overlay.style.height="100%";

        overlay.style.background="rgba(0,0,0,.85)";

        overlay.style.display="flex";

        overlay.style.alignItems="center";

        overlay.style.justifyContent="center";

        overlay.style.zIndex="9999";

        const image=document.createElement("img");

        image.src=img.src;

        image.style.maxWidth="90%";

        image.style.maxHeight="90%";

        image.style.borderRadius="20px";

        overlay.appendChild(image);

        document.body.appendChild(overlay);

        overlay.onclick=function(){

            overlay.remove();

        }

    });

});


/*==============================
BUTTON HOVER SOUND PLACEHOLDER
==============================*/

document.querySelectorAll("button").forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transition=".3s";

    });

});


/*==============================
SCROLL TO TOP
==============================*/

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.style.position="fixed";

topBtn.style.bottom="30px";

topBtn.style.right="30px";

topBtn.style.width="55px";

topBtn.style.height="55px";

topBtn.style.borderRadius="50%";

topBtn.style.border="none";

topBtn.style.background="#b63a5b";

topBtn.style.color="#fff";

topBtn.style.fontSize="22px";

topBtn.style.cursor="pointer";

topBtn.style.display="none";

topBtn.style.zIndex="5000";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};


/*==============================
LOADING ANIMATION
==============================*/

window.addEventListener("load",()=>{

    document.body.style.opacity="1";

});


/*==============================
KEYBOARD SHORTCUTS
==============================*/

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        modal.style.display="none";

        loginPopup.style.display="none";

        cartSidebar.classList.remove("active");

        wishlistSidebar.classList.remove("active");

    }

});


/*==============================
PRODUCT COUNT
==============================*/

function updateCartCount(){

    let count=document.querySelector(".cart-count");

    if(!count){

        count=document.createElement("span");

        count.className="cart-count icon-badge";

        document.querySelector(".fa-bag-shopping").parentElement.style.position="relative";

        document.querySelector(".fa-bag-shopping").parentElement.appendChild(count);

    }

    count.innerHTML=cart.length;

}


/*==============================
UPDATE CART MODIFICATION
==============================*/

const originalUpdateCart=updateCart;

updateCart=function(){

    originalUpdateCart();

    updateCartCount();

}


/*==============================
WELCOME MESSAGE
==============================*/

setTimeout(()=>{

    console.log("Welcome to Luxe Beauty");

},1000);


/*==============================
INITIALIZATION
==============================*/

document.addEventListener("DOMContentLoaded",()=>{

    updateCartCount();

    updateCart();

});


/*==============================
END OF SCRIPT
==============================*/
/*=========================================
SCRIPT.JS
PART 4
Wishlist
=========================================*/

const wishlistSidebar = document.getElementById("wishlistSidebar");

const wishlistBody = document.getElementById("wishlistBody");

const wishlistCountEl = document.getElementById("wishlistCount");

let wishlist = [];

function updateWishlist(){

    wishlistBody.innerHTML = "";

    if(wishlist.length===0){

        wishlistBody.innerHTML = `<p class="wishlist-empty">Your wishlist is empty.</p>`;

    }

    wishlist.forEach((item,index)=>{

        const div = document.createElement("div");

        div.className = "wishlist-item";

        div.innerHTML = `

            <img src="${item.image}">

            <div>

                <h4>${item.title}</h4>

                <p>${item.price}</p>

                <div class="wi-actions">

                    <button class="move-to-cart" data-index="${index}">Add To Cart</button>

                    <button class="remove-wish" data-index="${index}">Remove</button>

                </div>

            </div>

        `;

        wishlistBody.appendChild(div);

    });

    wishlistCountEl.innerText = wishlist.length;

    document.querySelectorAll(".remove-wish").forEach(btn=>{

        btn.addEventListener("click",()=>{

            wishlist.splice(btn.dataset.index,1);

            updateWishlist();

            syncWishIcons();

        });

    });

    document.querySelectorAll(".move-to-cart").forEach(btn=>{

        btn.addEventListener("click",()=>{

            const item = wishlist[btn.dataset.index];

            cart.push({ title:item.title, price:item.price, image:item.image });

            updateCart();

            wishlist.splice(btn.dataset.index,1);

            updateWishlist();

            syncWishIcons();

        });

    });

}

function syncWishIcons(){

    document.querySelectorAll(".wish-icon").forEach(icon=>{

        const card = icon.closest(".product-card, .seller-card");

        if(!card) return;

        const title = card.querySelector("h3").innerText;

        const isSaved = wishlist.some(w=>w.title===title);

        icon.classList.toggle("active", isSaved);

    });

}

document.querySelectorAll(".wish-icon").forEach(icon=>{

    icon.addEventListener("click",(e)=>{

        e.stopPropagation();

        const card = icon.closest(".product-card, .seller-card");

        const title = card.querySelector("h3").innerText;

        const priceText = card.querySelector("h4").innerText;

        const image = card.querySelector("img").src;

        const existingIndex = wishlist.findIndex(w=>w.title===title);

        if(existingIndex > -1){

            wishlist.splice(existingIndex,1);

        } else {

            wishlist.push({ title, price:priceText, image });

        }

        updateWishlist();

        syncWishIcons();

    });

});

document.getElementById("wishlistIcon").addEventListener("click",()=>{

    wishlistSidebar.classList.add("active");

    cartSidebar.classList.remove("active");

});

document.getElementById("closeWishlist").addEventListener("click",()=>{

    wishlistSidebar.classList.remove("active");

});

updateWishlist();


/*=========================================
SCRIPT.JS
PART 5
Shade Finder Quiz
=========================================*/

const shadeInfo = {

    ruby:{ name:"Classic Ruby", color:"#8B0000", desc:"A timeless warm red built for confident, everyday glam with a comfortable matte finish." },

    rosekiss:{ name:"Rose Kiss", color:"#C2185B", desc:"A cool-toned rose that brings soft, polished elegance to your everyday look." },

    vividpink:{ name:"Vivid Pink", color:"#E91E63", desc:"A vibrant neutral pink that pops in photos and works beautifully for any skin tone." },

    royalmagenta:{ name:"Royal Magenta", color:"#D81B60", desc:"A glamorous glossy magenta made for date nights and party season." },

    deepscarlet:{ name:"Deep Scarlet", color:"#B71C1C", desc:"A bold matte scarlet for those who love making a statement." },

    wineberry:{ name:"Wine Berry", color:"#880E4F", desc:"A rich, satin berry-wine tone with a smooth, luxurious feel." }

};

const quizSteps = document.querySelectorAll(".quiz-step");

const quizDots = document.querySelectorAll(".quiz-progress .dot");

const quizBackBtn = document.getElementById("quizBack");

const quizNextBtn = document.getElementById("quizNext");

const quizNavRow = document.getElementById("quizNavRow");

const quizResultBox = document.getElementById("quizResult");

const resultSwatch = document.getElementById("resultSwatch");

const resultName = document.getElementById("resultName");

const resultDesc = document.getElementById("resultDesc");

let quizCurrentStep = 1;

let quizAnswers = {};

function renderQuizStep(){

    quizSteps.forEach(step=>{

        step.classList.toggle("active", parseInt(step.dataset.step) === quizCurrentStep);

    });

    quizDots.forEach(dot=>{

        const stepNum = parseInt(dot.dataset.step);

        dot.classList.toggle("active", stepNum === quizCurrentStep);

        dot.classList.toggle("done", stepNum < quizCurrentStep);

    });

    quizBackBtn.disabled = quizCurrentStep === 1;

    quizNextBtn.innerText = quizCurrentStep === quizSteps.length ? "See My Shade" : "Next";

    quizNextBtn.disabled = !quizAnswers[quizCurrentStep];

    const activeStep = document.querySelector(`.quiz-step[data-step="${quizCurrentStep}"]`);

    activeStep.querySelectorAll(".quiz-option").forEach(opt=>{

        opt.classList.toggle("selected", quizAnswers[quizCurrentStep] === opt.dataset.scores);

    });

}

document.querySelectorAll(".quiz-option").forEach(option=>{

    option.addEventListener("click",()=>{

        quizAnswers[quizCurrentStep] = option.dataset.scores;

        renderQuizStep();

    });

});

quizNextBtn.addEventListener("click",()=>{

    if(quizCurrentStep < quizSteps.length){

        quizCurrentStep++;

        renderQuizStep();

    } else {

        showQuizResult();

    }

});

quizBackBtn.addEventListener("click",()=>{

    if(quizCurrentStep > 1){

        quizCurrentStep--;

        renderQuizStep();

    }

});

function showQuizResult(){

    const totals = { ruby:0, rosekiss:0, vividpink:0, royalmagenta:0, deepscarlet:0, wineberry:0 };

    Object.values(quizAnswers).forEach(scoreStr=>{

        const scores = JSON.parse(scoreStr);

        Object.keys(scores).forEach(key=>{

            totals[key] += scores[key];

        });

    });

    let winnerKey = "ruby";

    let winnerScore = -1;

    Object.keys(totals).forEach(key=>{

        if(totals[key] > winnerScore){

            winnerScore = totals[key];

            winnerKey = key;

        }

    });

    const winner = shadeInfo[winnerKey];

    resultSwatch.style.background = winner.color;

    resultName.innerText = winner.name;

    resultDesc.innerText = winner.desc;

    resultSwatch.dataset.color = winner.color;

    resultSwatch.dataset.name = winner.name;

    document.querySelectorAll(".quiz-step").forEach(step=> step.classList.remove("active"));

    quizNavRow.style.display = "none";

    quizResultBox.classList.add("active");

}

document.getElementById("tryResultShade").addEventListener("click",()=>{

    const color = resultSwatch.dataset.color;

    selectShade(color);

    document.getElementById("tryon").scrollIntoView({ behavior:"smooth" });

});

document.getElementById("addResultToCart").addEventListener("click",()=>{

    const color = resultSwatch.dataset.color;

    const name = resultSwatch.dataset.name;

    const swatchImage = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='120' height='120' fill='${color}'/></svg>`)}`;

    cart.push({ title:`${name} Lipstick`, price:"₹999", image:swatchImage });

    updateCart();

    cartSidebar.classList.add("active");

});

document.getElementById("quizRestart").addEventListener("click",()=>{

    quizCurrentStep = 1;

    quizAnswers = {};

    quizResultBox.classList.remove("active");

    quizNavRow.style.display = "flex";

    renderQuizStep();

});

// ===== Commercial video =====
// ===== Commercial film =====
(function () {
    const stage = document.getElementById('videoStage');
    const video = document.getElementById('adVideo');
    const soundB = document.getElementById('videoSound');
    const canvas = document.getElementById('sparkles');
    const nameEl = document.getElementById('shadeName');
    const swatches = [...stage.querySelectorAll('.swatch')];
    if (!stage || !video) return;

    /* keep video running */
    const tryPlay = () => video.play().catch(e => console.warn('Video blocked:', e));
    tryPlay();
    ['click', 'touchstart', 'scroll'].forEach(ev =>
        window.addEventListener(ev, () => video.paused && tryPlay(), { once: true, passive: true }));
    video.addEventListener('error', () => console.error('Video failed to load: check path/codec'));
    document.addEventListener('visibilitychange', () => !document.hidden && tryPlay());

    /* sound */
    soundB.addEventListener('click', () => {
        video.muted = !video.muted;
        soundB.innerHTML = video.muted
            ? '<i class="fa-solid fa-volume-xmark"></i>'
            : '<i class="fa-solid fa-volume-high"></i>';
    });

    /* shades: click to pick, auto-cycles until the user takes over */
    let idx = 0;
    function setShade(i) {
        idx = i;
        swatches.forEach((s, n) => s.classList.toggle('active', n === i));
        stage.style.setProperty('--accent', swatches[i].dataset.color);
        nameEl.textContent = swatches[i].dataset.name;
    }
    let timer = setInterval(() => setShade((idx + 1) % swatches.length), 4000);
    swatches.forEach((s, i) => s.addEventListener('click', () => {
        clearInterval(timer);
        setShade(i);
    }));

    /* cursor glow */
    stage.addEventListener('mousemove', e => {
        const r = stage.getBoundingClientRect();
        stage.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        stage.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });

    /* reveal text when it scrolls into view */
    new IntersectionObserver(([e]) => stage.classList.toggle('in', e.isIntersecting),
        { threshold: 0.35 }).observe(stage);

    /* gold dust */
    const ctx = canvas.getContext('2d');
    let W, H, running = true;
    const resize = () => { W = canvas.width = stage.clientWidth; H = canvas.height = stage.clientHeight; };
    resize(); window.addEventListener('resize', resize);

    const make = (anywhere) => ({
        x: Math.random() * W, y: anywhere ? Math.random() * H : H + 10,
        r: Math.random() * 1.6 + .4, vy: Math.random() * .35 + .1,
        d: Math.random() * 6.28, a: Math.random() * .5 + .25
    });
    const parts = Array.from({ length: 45 }, () => make(true));

    (function draw() {
        if (running) {
            ctx.clearRect(0, 0, W, H);
            ctx.shadowColor = '#e8cfa0'; ctx.shadowBlur = 10; ctx.fillStyle = '#f3dfb8';
            parts.forEach((p, i) => {
                p.y -= p.vy; p.d += .02; p.x += Math.sin(p.d) * .3;
                ctx.globalAlpha = p.a * (.55 + .45 * Math.sin(p.d * 3));
                ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
                if (p.y < -10) parts[i] = make(false);
            });
        }
        requestAnimationFrame(draw);
    })();
    new IntersectionObserver(([e]) => { running = e.isIntersecting; }).observe(stage);
})();renderQuizStep();