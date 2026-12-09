const envelope = document.getElementById('envelope');
const instruction = document.getElementById('instruction');
const heartsContainer = document.getElementById('hearts-container');
const photoGallery = document.getElementById('photo-gallery');
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const captionTitle = document.getElementById('caption-title');
const captionText = document.getElementById('caption-text');

// كلام مختلف لكل صورة من الصور الثلاث
const captions = [
    {
        title: "يا بخت الكاميرا بيكي ✨",
        text: "أول صورة لوحدها كفيلة تخطف القلب، مفيش في جمالك اتنين ❤️"
    },
    {
        title: "ضحكتك حكاية تانية 😍",
        text: "التفاصيل دي بتخلي اليوم كله أحلى وأروق بكتير 🌹"
    },
    {
        title: "قمر منور في كل وقت 💖",
        text: "كل صورة أحلى من اللي قبلها.. ربنا يحفظك يا أجمل حد ✨"
    }
];

let isOpen = false;
let currentSlide = 0;
let heartInterval;
let slideInterval;

// فتح وغلق الظرف
envelope.addEventListener('click', () => {
    isOpen = !isOpen;
    
    if (isOpen) {
        envelope.classList.add('open');
        instruction.textContent = 'دوسي على الصورة عشان تقلبي بين الصور ❤️';
        startHearts();
        startSlideshow();
    } else {
        envelope.classList.remove('open');
        instruction.textContent = 'دوسي على الظرف عشان تفتحي الرسالة 💌';
        stopHearts();
        stopSlideshow();
    }
});

// تقليب الصور عند الضغط عليها بدون قفل الظرف
photoGallery.addEventListener('click', (e) => {
    if (!isOpen) return;
    e.stopPropagation(); // يمنع قفل الظرف عند الضغط على الصورة
    nextSlide();
    resetSlideshow();
});

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
        dots[i].classList.toggle('active', i === index);
    });
    captionTitle.textContent = captions[index].title;
    captionText.textContent = captions[index].text;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function startSlideshow() {
    currentSlide = 0;
    showSlide(0);
    slideInterval = setInterval(nextSlide, 3500); // يقلب الصورة تلقائياً كل 3.5 ثواني
}

function stopSlideshow() {
    clearInterval(slideInterval);
}

function resetSlideshow() {
    stopSlideshow();
    slideInterval = setInterval(nextSlide, 3500);
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    
    const emojis = ['❤️', '💖', '✨', '🌹', '😍'];
    heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
    
    const duration = Math.random() * 3 + 3;
    heart.style.animationDuration = duration + 's';
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

function startHearts() {
    for (let i = 0; i < 12; i++) {
        setTimeout(createHeart, i * 100);
    }
    heartInterval = setInterval(createHeart, 400);
}

function stopHearts() {
    clearInterval(heartInterval);
}