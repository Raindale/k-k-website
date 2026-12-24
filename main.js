document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.getElementById('menu-btn');
    const navbar = document.querySelector('.header .navbar');
  
    menuBtn.addEventListener('click', function() {
        navbar.classList.toggle('active');
    });
  });

function done() {
    alert("Sent Successful");
}

function cart() {
    alert("Added to Cart");
}