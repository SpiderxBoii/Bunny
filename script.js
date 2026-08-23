/* =====================================================
   GOOD MORNING BUNNY
   JAVASCRIPT
===================================================== */

/* =====================================================
   VARIABLES
===================================================== */

let currentScreen = 1;

const totalScreens = 8;

const screens = document.querySelectorAll(".screen");

/* =====================================================
   SCREEN NAVIGATION
===================================================== */

function showScreen(number) {
  if (number < 1 || number > totalScreens) {
    return;
  }

  screens.forEach((screen) => {
    screen.classList.remove("active");
  });

  const target = document.getElementById(`screen${number}`);

  if (!target) {
    return;
  }

  target.classList.add("active");

  currentScreen = number;

  /*
        Create a few hearts when
        reaching special screens.
    */

  if (number === 4 || number === 8) {
    createHearts(8);
  }
}

/* =====================================================
   NEXT BUTTONS
===================================================== */

document.querySelectorAll(".next-btn").forEach((button) => {
  button.addEventListener("click", () => {
    showScreen(currentScreen + 1);
  });
});

/* =====================================================
   WAKE UP BUNNY
===================================================== */

const wakeBtn = document.getElementById("wakeBtn");

const firstBunny = document.getElementById("bunny");

wakeBtn.addEventListener("click", () => {
  /*
            Wake animation.
        */

  firstBunny.classList.remove("sleeping");

  firstBunny.classList.add("awake");

  /*
            Remove ZZZ.
        */

  const zzz = document.querySelector(".zzz");

  if (zzz) {
    zzz.style.opacity = "0";
  }

  /*
            Button text.
        */

  wakeBtn.textContent = "Good morning, bunny 🐰";

  /*
            Tiny delay before
            next screen.
        */

  setTimeout(() => {
    showScreen(2);
  }, 850);
});

/* =====================================================
   MOOD SYSTEM
===================================================== */

const moodCards = document.querySelectorAll(".mood-card");

const moodResponse = document.getElementById("moodResponse");

const moodNext = document.getElementById("moodNext");

moodCards.forEach((card) => {
  card.addEventListener("click", () => {
    /*
                Clear old selection.
            */

    moodCards.forEach((item) => {
      item.classList.remove("selected");
    });

    /*
                Select current.
            */

    card.classList.add("selected");

    /*
                Show response.
            */

    moodResponse.textContent = card.dataset.message;

    /*
                Reveal continue button.
            */

    moodNext.classList.add("show");

    /*
                Cute heart effect.
            */

    createHearts(4);
  });
});

/* =====================================================
   SOUND
===================================================== */

let soundEnabled = false;

const soundBtn = document.getElementById("soundBtn");

soundBtn.addEventListener("click", () => {
  soundEnabled = !soundEnabled;

  soundBtn.textContent = soundEnabled ? "🔊" : "♫";

  if (soundEnabled) {
    createHearts(3);
  }
});

/* =====================================================
   HEARTS
===================================================== */

function createHearts(amount = 5) {
  const layer = document.getElementById("heartLayer");

  const heartSymbols = ["♡", "♥", "💕", "🌸", "✦"];

  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");

    heart.className = "floating-heart";

    heart.textContent =
      heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.animationDelay = Math.random() * 0.8 + "s";

    heart.style.fontSize = 12 + Math.random() * 14 + "px";

    layer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 3500);
  }
}

/* =====================================================
   BUNNY CLICK
===================================================== */

document.querySelectorAll(".bunny").forEach((bunny) => {
  bunny.addEventListener("click", () => {
    bunny.style.transform = "scale(1.12) rotate(-3deg)";

    setTimeout(() => {
      bunny.style.transform = "";
    }, 250);

    createHearts(3);
  });
});

/* =====================================================
   EASTER EGG
   TAP THE BUNNY 3 TIMES
===================================================== */

let bunnyClicks = 0;

document.querySelectorAll(".bunny").forEach((bunny) => {
  bunny.addEventListener("click", () => {
    bunnyClicks++;

    if (bunnyClicks === 3) {
      showBunnyMessage();

      bunnyClicks = 0;
    }
  });
});

function showBunnyMessage() {
  const message = document.createElement("div");

  message.textContent = "Hey! Stop poking me! 😭🐰";

  message.style.position = "fixed";

  message.style.left = "50%";

  message.style.top = "18%";

  message.style.transform = "translateX(-50%)";

  message.style.padding = "12px 18px";

  message.style.background = "rgba(255,255,255,.9)";

  message.style.borderRadius = "20px";

  message.style.color = "#51444a";

  message.style.fontWeight = "600";

  message.style.zIndex = "500";

  message.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";

  document.body.appendChild(message);

  setTimeout(() => {
    message.remove();
  }, 2200);
}

/* =====================================================
   RESTART
===================================================== */

const restartBtn = document.getElementById("restartBtn");

restartBtn.addEventListener("click", () => {
  showScreen(1);

  createHearts(6);
});

/* =====================================================
   SWIPE SUPPORT
===================================================== */

let touchStartX = 0;

let touchEndX = 0;

document.addEventListener(
  "touchstart",
  (event) => {
    touchStartX = event.changedTouches[0].screenX;
  },
  {
    passive: true,
  },
);

document.addEventListener(
  "touchend",
  (event) => {
    touchEndX = event.changedTouches[0].screenX;

    handleSwipe();
  },
  {
    passive: true,
  },
);

function handleSwipe() {
  const difference = touchEndX - touchStartX;

  /*
        Don't navigate for
        small finger movements.
    */

  if (Math.abs(difference) < 90) {
    return;
  }

  /*
        Don't let swipe accidentally
        skip the mood interaction.
    */

  if (currentScreen === 5) {
    return;
  }

  if (difference < 0) {
    showScreen(currentScreen + 1);
  } else {
    showScreen(currentScreen - 1);
  }
}

/* =====================================================
   KEYBOARD SUPPORT
===================================================== */

document.addEventListener("keydown", (event) => {
  /*
            Ignore when clicking
            buttons with keyboard.
        */

  if (event.target.tagName === "BUTTON") {
    return;
  }

  if (event.key === "ArrowRight") {
    showScreen(currentScreen + 1);
  }

  if (event.key === "ArrowLeft") {
    showScreen(currentScreen - 1);
  }
});

/* =====================================================
   PREVENT DOUBLE-TAP ZOOM
===================================================== */

let lastTouchEnd = 0;

document.addEventListener(
  "touchend",
  (event) => {
    const now = Date.now();

    if (now - lastTouchEnd <= 300) {
      event.preventDefault();
    }

    lastTouchEnd = now;
  },
  {
    passive: false,
  },
);

/* =====================================================
   RANDOM FLOWER / HEART EFFECT
===================================================== */

setInterval(() => {
  /*
            Very occasional hearts,
            not too distracting.
        */

  if (Math.random() > 0.65) {
    createHearts(1);
  }
}, 5000);

/* =====================================================
   INITIALIZE
===================================================== */

showScreen(1);

const bgMusic = document.getElementById("bgMusic");

wakeBtn.addEventListener("click", () => {
  bgMusic.volume = 0.35;

  bgMusic.play().catch(() => {
    console.log("Music needs user interaction.");
  });
});
