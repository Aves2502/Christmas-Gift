/* Step 1 test: if you see this in the browser console, the JS file is connected */
/* =========================================
   THE PHRASES INSIDE EACH ENVELOPE
   Change these anytime — they match the
   data-letter numbers on the buttons (0–5).
   ========================================= */
   const letters = [
    "I appreciate you so much.",
    "Thank you for accepting me for me.🥹",
    "You deserve all the love, happiness, and success in the world.😊",
    "I am always here for you.😊",
    "Finding you was the best thing to happen to me this year.🥹",
    "Merry Christmas Jules, I love you.❤️",
  ];
  
  /* Grab the pieces of the page we need to talk to */
  const envelopes = document.querySelectorAll(".envelope");
  const modal = document.getElementById("letter-modal");
  const messageEl = document.getElementById("letter-message");
  const closeButtons = document.querySelectorAll("[data-close]");
  
  /* Open the popup and show the phrase for that envelope */
  function openLetter(index) {
    const phrase = letters[index];
  
    if (!phrase) {
      return;
    }
  
    messageEl.textContent = phrase;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  
  /* Hide the popup again */
  function closeLetter() {
    modal.hidden = true;
    document.body.style.overflow = "";
  
    envelopes.forEach((envelope) => {
      envelope.classList.remove("open");
    });
  }
  
  /* When she clicks an envelope… */
  envelopes.forEach((envelope) => {
    envelope.addEventListener("click", () => {
      const index = Number(envelope.dataset.letter);
  
      envelopes.forEach((other) => other.classList.remove("open"));
      envelope.classList.add("open");
      openLetter(index);
    });
  });
  
  /* Close when she clicks the backdrop or the Close button */
  closeButtons.forEach((button) => {
    button.addEventListener("click", closeLetter);
  });
  
  /* Also close if she presses Escape */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeLetter();
    }
  });
