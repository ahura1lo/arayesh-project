const cards = document.querySelectorAll(".hidden-card");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show-card");
    } else {
      entry.target.classList.remove("show-card"); // ریست وقتی از صفحه خارج شد
    }
  });
}, { threshold: 0.2 });



cards.forEach(card => observer.observe(card));

function openModal() {
  document.getElementById("buyModal").style.display = "flex";
}
function closeModal() {
  document.getElementById("buyModal").style.display = "none";
}