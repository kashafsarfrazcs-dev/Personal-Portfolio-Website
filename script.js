// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if(menuBtn && navMenu){

    menuBtn.addEventListener("click", () => {

        const opened = navMenu.classList.toggle("open");

        menuBtn.setAttribute(
            "aria-expanded",
            opened
        );

    });


    // Close menu after clicking link

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("open");

            menuBtn.setAttribute(
                "aria-expanded",
                false
            );

        });

    });


    // Close outside click

    document.addEventListener("click",(event)=>{

        if(
            !menuBtn.contains(event.target) &&
            !navMenu.contains(event.target)
        ){

            navMenu.classList.remove("open");

            menuBtn.setAttribute(
                "aria-expanded",
                false
            );

        }

    });

}



// ================= SCROLL REVEAL =================


const reveals = document.querySelectorAll(".reveal");


const observer = new IntersectionObserver(

(entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            entry.target.classList.add("show");


            observer.unobserve(
                entry.target
            );


        }


    });


},

{
    threshold:0.15
}

);



reveals.forEach(element=>{

    observer.observe(element);

});




// ================= ACTIVE NAVBAR =================


const sections =
document.querySelectorAll("section");


const navLinks =
document.querySelectorAll("nav a");



window.addEventListener("scroll",()=>{


    let current="";


    sections.forEach(section=>{


        const sectionTop =
        section.offsetTop - 150;



        if(scrollY >= sectionTop){

            current =
            section.getAttribute("id");

        }


    });



    navLinks.forEach(link=>{


        link.classList.remove(
            "active"
        );


        if(
            link.getAttribute("href")
            === "#" + current
        ){

            link.classList.add(
                "active"
            );

        }


    });


});




// ================= FOOTER YEAR =================


const year =
document.getElementById("year");


if(year){

    year.textContent =
    new Date().getFullYear();

}
