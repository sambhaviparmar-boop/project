// let slideIndex=0;
// let slides=document.querySelectorAll('.slide')
// let prev=document.querySelector('#prev')
// let next=document.querySelector('#next')

// function showSlide(n){
//     slides.forEach((slide,i) => {
//         slide.classList.toggle('active',i==n)
//     });
//     slideIndex=n;

// }

// prev.addEventListener('click',function(){
//  slideIndex=(slideIndex-1+slides.length)%slides.length
//     showSlide(slideIndex)
// })

// next.addEventListener('click',function(){
//     slideIndex=(slideIndex+1)%slides.length
//     showSlide(slideIndex)
// })


// let productSlides = document.querySelectorAll('.product-slider .slides img');
// let productIndex = 0;

// function showProductSlide(n) {
//   productSlides.forEach(slide => slide.classList.remove('active'));
//   productSlides[n].classList.add('active');
// }

// document.getElementById('nextProduct').addEventListener('click', () => {
//   productIndex = (productIndex + 1) % productSlides.length;
//   showProductSlide(productIndex);
// });

// document.getElementById('prevProduct').addEventListener('click', () => {
//   productIndex = (productIndex - 1 + productSlides.length) % productSlides.length;
//   showProductSlide(productIndex);
// });

// // Auto-slide every 5 seconds
// setInterval(() => {
//   productIndex = (productIndex + 1) % productSlides.length;
//   showProductSlide(productIndex);
// }, 5000);

let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

// Function to show the current slide
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) {
      slide.classList.add("active");
    }
  });
}

// Function to show next slide
function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// Auto slide every 4 seconds
setInterval(nextSlide,3000);

// Optional: for prev/next buttons
document.getElementById("next").addEventListener("click", nextSlide);
document.getElementById("prev").addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});
