const examples = {
  json: {
    code: `{
  "student": {
    "name": "Pradeep",
    "course": "Full Stack Development"
  }
}`,
    description: "JSON stores data as key-value pairs and arrays."
  },
  xml: {
    code: `<student>
  <name>Pradeep</name>
  <course>Full Stack Development</course>
</student>`,
    description: "XML stores data using nested, named tags."
  }
};

const example = document.querySelector("#format-example");
const description = document.querySelector("#format-description");

function showFormat(format) {
  example.textContent = examples[format].code;
  description.textContent = examples[format].description;
  document.querySelectorAll(".format-button").forEach((button) => {
    const selected = button.dataset.format === format;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

document.querySelectorAll(".format-button").forEach((button) => {
  button.addEventListener("click", () => showFormat(button.dataset.format));
});

document.querySelector("#check-answer").addEventListener("click", () => {
  const answer = document.querySelector("#quiz-answer").value;
  const feedback = document.querySelector("#quiz-feedback");

  if (!answer) {
    feedback.textContent = "Please choose an answer first.";
    feedback.style.color = "#a15c00";
  } else if (answer === "GET") {
    feedback.textContent = "Correct! GET is commonly used to retrieve data.";
    feedback.style.color = "#167044";
  } else {
    feedback.textContent = "Not quite. Try again: which method reads a resource?";
    feedback.style.color = "#b42318";
  }
});

showFormat("json");