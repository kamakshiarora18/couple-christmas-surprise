
const openGift = document.getElementById("openGift");
const openButton = document.getElementById("openButton");

const welcome = document.getElementById("welcome");
const surprise = document.getElementById("surprise");

const audio = document.getElementById("prankAudio");
const audioStatus = document.getElementById("audioStatus");

const stopButton = document.getElementById("stopButton");
const secret = document.getElementById("secret");

let opened = false;

// OPEN THE GIFT

async function openSurprise() {

  if (opened) return;

  opened = true;

  welcome.classList.add("hidden");
  surprise.classList.remove("hidden");

  // Play audio immediately after clicking

  try {

    await audio.play();

    audioStatus.textContent =
      "♪ Your surprise is playing...";

  } catch (error) {

    audioStatus.textContent =
      "Tap below to play your surprise.";

    const playAgain = document.createElement("button");

    playAgain.className = "primary-button";
    playAgain.textContent = "Play the surprise ♡";

    audioStatus.after(playAgain);

    playAgain.addEventListener("click", async () => {

      try {

        await audio.play();

        playAgain.remove();

        audioStatus.textContent =
          "♪ Your surprise is playing...";

      } catch {

        audioStatus.textContent =
          "Couldn't play the audio. Check surprise.mp3.";

      }

    });

  }

}

// BUTTON EVENTS

openGift.addEventListener("click", openSurprise);
openButton.addEventListener("click", openSurprise);


// SHOW SECRET MESSAGE

function revealSecret() {

  secret.classList.remove("hidden");

  stopButton.classList.add("hidden");

  audioStatus.textContent =
    "Surprise complete! 💗";

  secret.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

}


// WHEN AUDIO ENDS

audio.addEventListener("ended", revealSecret);


// STOP AUDIO BUTTON

stopButton.addEventListener("click", () => {

  audio.pause();

  audio.currentTime = 0;

  revealSecret();

});


// FALLING SNOW ANIMATION

function makeSnow() {

  const flake = document.createElement("span");

  flake.textContent =
    Math.random() > 0.5 ? "✧" : "❄";

  flake.style.cssText = `
    position: fixed;
    top: -20px;
    left: ${Math.random() * 100}vw;
    color: #d99db0;
    opacity: ${0.25 + Math.random() * 0.45};
    font-size: ${9 + Math.random() * 10}px;
    pointer-events: none;
    z-index: 0;
    animation: fall ${5 + Math.random() * 5}s linear forwards;
  `;

  document.body.appendChild(flake);

  setTimeout(() => {
    flake.remove();
  }, 10500);

}


// SNOW ANIMATION CSS

const snowStyle = document.createElement("style");

snowStyle.textContent = `
  @keyframes fall {
    to {
      transform: translateY(110vh) rotate(240deg);
      opacity: 0;
    }
  }
`;

document.head.appendChild(snowStyle);


// CREATE SNOW EVERY 550ms

setInterval(makeSnow, 550);
