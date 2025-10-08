const speeds = {
    man: 5,
    bicycle: 20,
    car: 90,
    airplane: 800,
  };

  const input = document.getElementById("masofa");
  const button = document.querySelector(".black");
  const cards = document.querySelectorAll(".card p");

  button.addEventListener("click", () => {
    let distance = parseFloat(input.value);
  
    if (isNaN(distance) || distance <= 0) {
      alert("Masofani to‘g‘ri kiriting!");
      return;
    }

    cards[0].textContent = (distance / speeds.man).toFixed(2) + " soat";
    cards[1].textContent = (distance / speeds.bicycle).toFixed(2) + " soat";
    cards[2].textContent = (distance / speeds.car).toFixed(2) + " soat";
    cards[3].textContent = (distance / speeds.airplane).toFixed(2) + " soat";
  });