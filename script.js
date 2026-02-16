const calculateBtn = document.getElementById("calculateBtn");
const weight = document.getElementById("weight");
const planet = document.getElementById("planet");

const gravity = [
  { name: "mercury", value: 0.38 },
  { name: "venus", value: 0.91 },
  { name: "mars", value: 0.38 },
  { name: "jupiter", value: 2.34 },
  { name: "saturn", value: 1.06 },
  { name: "uranus", value: 0.92 },
  { name: "neptune", value: 1.19 },
];

calculateBtn.addEventListener("click", () => {
     if (weight.value === "" || planet.value === "") {
        alert("Please enter your weight and select a planet.");
        return;
    }

    const newWeight = weight.value * gravity.find((g) => g.name === planet.value).value;
  document.getElementById("result").textContent =
    `Your weight on ${planet.value} is ${newWeight.toFixed(2)} kg.`;
    }
);


