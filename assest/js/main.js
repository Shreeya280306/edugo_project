
fetch("header.html")
    .then(response => response.text())
    .then(data =>{
        document.getElementById("header").innerHTML = data;
    
fetch("categories.html")
     .then(response => response.text())
     .then(data => document.getElementById("categories").innerHTML = data);

fetch("course.html")
    .then(response => response.text())
    .then(data => document.getElementById("course").innerHTML = data);

fetch("about_us.html")
    .then(response => response.text())
    .then(data => document.getElementById("about_us").innerHTML = data);

fetch("testimonial.html")
    .then(response => response.text())
    .then(data => document.getElementById("testimonial").innerHTML = data);

 fetch("footer.html")
    .then(response => response.text())
    .then(data => document.getElementById("footer").innerHTML = data);   
        // Navbar elements
        const navbar = document.querySelector('.navbar');
        const openMenu = document.querySelector('.open-menu');
        const closeMenu = document.querySelector('.close-menu');
        const links = document.querySelectorAll('.link');
        const overlay = document.querySelector('.overlay');

        // Toggle menu
        const toggleMenu = function () {
            navbar.classList.toggle('active');
            overlay.classList.toggle('active');
        };

        openMenu.addEventListener('click', toggleMenu);
        closeMenu.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu);

        links.forEach(function (link) {
            link.addEventListener('click', toggleMenu);
        });
    });

//Header & top-btn slide-In animation on scroll
const header = document.querySelector('.header')
const topBtn = document.querySelector('.top-btn')
window.addEventListener('scroll',function(){
    if(this.scrollY > 100){
        header.classList.add('active')
        topBtn.classList.add('active')
    }else{
        header.classList.remove('active')
        topBtn.classList.remove('active')
    }
})

