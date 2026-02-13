document.addEventListener("DOMContentLoaded", () => {
  const chocolate = document.getElementById("chocolate");
  const finalMessage = document.getElementById("final-message");
  const bgContainer = document.querySelector(".background-hearts");
    
  // Page Navigation Elements
  const page1 = document.getElementById('page-1');
  const page2 = document.getElementById('page-2');
  const nextBtn = document.getElementById('next-btn');

  nextBtn.addEventListener('click', () => {
      page1.style.opacity = '0';
      setTimeout(() => {
          page1.classList.add('hidden');
          page2.classList.remove('hidden');
          // Trigger reflow
          void page2.offsetWidth; 
          page2.style.opacity = '1'; // Ensure it's visible if we add opacity transition
      }, 500);
  });

  let bites = 0;
  const maxBites = 5; // Number of clicks to finish

  // Generate floating hearts background
  setInterval(() => {
    createHeart();
  }, 500);

  function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 5 + 5 + "s";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    bgContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 10000);
  }

  chocolate.addEventListener("click", () => {
    bites++;

    // Visual bite effect
    updateChocolateVisual(bites);

    // Sound effect (optional)
    // const audio = new Audio('bite.mp3');
    // audio.play();

    if (bites >= maxBites) {
      finishChocolate();
    }
  });

  function updateChocolateVisual(bitesCount) {
    // We can simulate bites by changing clip-path or background
    // For simplicity, let's reduce opacity/size or change clip-path

    // Example clip-paths for 'bites' (approximated polygons)
    const biteStages = [
      "polygon(0 0, 100% 0, 100% 100%, 0% 100%)", // Full
      "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)", // Bite 1 (top left gone)
      "polygon(40% 0, 100% 0, 100% 100%, 0% 80%)", // Bite 2
      "polygon(60% 0, 100% 0, 100% 80%, 20% 80%)", // Bite 3
      "polygon(80% 0, 100% 0, 100% 50%, 40% 50%)", // Bite 4
      "polygon(0 0, 0 0, 0 0, 0 0)", // Gone
    ];

    // Safe index check
    const stage = Math.min(bitesCount, biteStages.length - 1);
    chocolate.style.clipPath = biteStages[stage];

    // Add shake effect
    chocolate.style.transform = `rotate(${Math.random() * 10 - 5}deg) scale(0.95)`;
    setTimeout(() => {
      chocolate.style.transform = "rotate(0) scale(1)";
    }, 100);
  }

  function finishChocolate() {
    chocolate.style.display = "none";
    //instruction.style.display = 'none';
    finalMessage.classList.remove("hidden");

    // Confetti explosion (simple version using hearts)
    for (let i = 0; i < 30; i++) {
      setTimeout(createHeart, i * 100);
    }
  }
});
