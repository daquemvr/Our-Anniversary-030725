
    // Floating hearts animation
    function createHeart() {
      const heart = document.createElement('div');
      heart.classList.add('heart');
      heart.innerHTML = '♥';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.animationDuration = Math.random() * 6 + 7 + 's';
      heart.style.fontSize = Math.random() * 15 + 18 + 'px';
      document.getElementById('hearts').appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 15000);
    } 

    setInterval(createHeart, 300);

    // Auto scroll to letter when clicked
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
          behavior: 'smooth'
        });
      });
    });
  

    const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let current = 0;

function showSlide(index){
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

nextBtn.addEventListener('click', () => {
    current++;
    if(current >= slides.length){
        current = 0;
    }
    showSlide(current);
});

prevBtn.addEventListener('click', () => {
    current--;
    if(current < 0){
        current = slides.length - 1;
    }
    showSlide(current);
});

