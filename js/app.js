const elMain = document.getElementById("mainImage");
const elHokage = document.querySelectorAll(".hokage");

elHokage.forEach(img => {
  img.addEventListener("click", () => {
    elMain.src = img.src
  });
});