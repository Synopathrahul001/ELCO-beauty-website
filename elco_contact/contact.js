/*=========================================================
                    MOBILE MENU
=========================================================*/

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navLinks.classList.toggle("active");

        menuBtn.querySelector("i").classList.toggle("fa-bars");
        menuBtn.querySelector("i").classList.toggle("fa-xmark");

    });

}

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

        if(menuBtn){

            menuBtn.querySelector("i").classList.remove("fa-xmark");
            menuBtn.querySelector("i").classList.add("fa-bars");

        }

    });

});


/*=========================================================
                SCROLL REVEAL
=========================================================*/

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{threshold:.2});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("fade-up");
    observer.observe(section);

});


/*=========================================================
                STICKY HEADER
=========================================================*/

window.addEventListener("scroll",()=>{

    const header = document.querySelector(".header");

    if(window.scrollY>80){

        header.style.boxShadow="0 10px 30px rgba(0,0,0,.1)";

    }
    else{

        header.style.boxShadow="0 2px 15px rgba(0,0,0,.05)";

    }

});


/*=========================================================
                ENQUIRY FORM VALIDATION
=========================================================*/

const enquiryForm = document.getElementById("enquiryForm");
const formNote = document.getElementById("formNote");

if(enquiryForm){

    enquiryForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(fullName===""||email===""||subject===""||message===""){

            showFormNote("Please fill in all required fields.","error");
            return;

        }

        if(!emailPattern.test(email)){

            showFormNote("Please enter a valid email address.","error");
            return;

        }

        // Simulated submission (no backend connected)
        showFormNote("Thank you! Your enquiry has been sent. We'll be in touch soon.","success");

        enquiryForm.reset();

    });

}

function showFormNote(text,type){

    formNote.innerText = text;
    formNote.className = "form-note "+type;

    setTimeout(()=>{

        formNote.innerText="";
        formNote.className="form-note";

    },5000);

}