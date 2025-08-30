
    // Greet functionality
    const greetBtn = document.getElementById("greetBtn");
    const greeting = document.getElementById("greeting");
    const nameInput = document.getElementById("nameInput");

    greetBtn.addEventListener("click", function() {
      const name = nameInput.value.trim();
      if (name) {
        greeting.textContent = `Hello, ${name}`;
      } else {
        greeting.textContent = "Hello";
      }
    });

    // Boxes color change functionality
    const redBox = document.getElementById("redBox");
    const blueBox = document.getElementById("blueBox");
    const greenBox = document.getElementById("greenBox");
    const yellowBox = document.getElementById("yellowBox");

    redBox.addEventListener("click", () => redBox.style.backgroundColor = "red");
    blueBox.addEventListener("click", () => blueBox.style.backgroundColor = "blue");
    greenBox.addEventListener("click", () => greenBox.style.backgroundColor = "green");
    yellowBox.addEventListener("click", () => yellowBox.style.backgroundColor = "yellow");
  