// FAQ collapsibles: clicking a question toggles the "open" class on its .faq-item.
// The CSS shows the answer only when the item has the "open" class.

function setFaqOpen(item, shouldOpen) {
  const icon = item.querySelector(".faq-icon");

  if (shouldOpen) {
    item.classList.add("open");
    icon.textContent = "−"; // minus sign
  } else {
    item.classList.remove("open");
    icon.textContent = "+";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const items = document.querySelectorAll(".faq-item");

  for (let item of items) {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", function () {
      setFaqOpen(item, !item.classList.contains("open"));
    });
  }

  document.getElementById("faq-expand").addEventListener("click", function () {
    for (let item of items) {
      setFaqOpen(item, true);
    }
  });

  document.getElementById("faq-collapse").addEventListener("click", function () {
    for (let item of items) {
      setFaqOpen(item, false);
    }
  });
});
