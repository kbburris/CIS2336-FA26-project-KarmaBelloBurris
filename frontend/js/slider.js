// Homepage picture slider: previous / next arrows (also the left and right arrow keys).
// Slide data is kept in an array of objects.
 
const homeSlides = [
  { src: "https://npr.brightspotcdn.com/dims4/default/57f115f/2147483647/strip/true/crop/1278x787+0+118/resize/880x542!/quality/90/?url=https%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2F56%2F28%2F6d21a58141a09eaff8f6c7663da8%2Fuh-sugar-land-campus-building.jpeg",
    alt: "A building on the University of Houston at Sugar Land campus", caption: "The University of Houston at Sugar Land campus" },
  { src: "https://www.uh.edu/sugarland/_images/sugar-land-campus_labeled-campus-map_2026.png",
    alt: "Labeled map of the University of Houston at Sugar Land campus", caption: "Campus map" },
  { src: "https://www.uh.edu/infotech/services/facilities-equipment/supported-classrooms/sab1/347/347a.jpg",
    alt: "A classroom at the University of Houston", caption: "Classrooms for learning and workshops" },
  { src: "https://www.egr.uh.edu/sites/ccoe.egr.uh.edu/files/images/page/sugarland_auditorium.jpg",
    alt: "The auditorium at the University of Houston at Sugar Land", caption: "The Sugar Land auditorium for events" }
];
 
let currentSlide = 0;
 
function showSlide(number) {
  // wrap around at both ends
  if (number < 0) {
    number = homeSlides.length - 1;
  } else if (number >= homeSlides.length) {
    number = 0;
  }
  currentSlide = number;
 
  const slide = homeSlides[currentSlide];
  const img = document.getElementById("slide-img");
  img.src = slide.src;
  img.alt = slide.alt;
 
  document.getElementById("slide-caption").textContent = slide.caption;
  document.getElementById("slide-count").textContent =
    "Picture " + (currentSlide + 1) + " of " + homeSlides.length;
}
 
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("prev").addEventListener("click", function () {
    showSlide(currentSlide - 1);
  });
 
  document.getElementById("next").addEventListener("click", function () {
    showSlide(currentSlide + 1);
  });
 
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") {
      showSlide(currentSlide - 1);
    } else if (e.key === "ArrowRight") {
      showSlide(currentSlide + 1);
    }
  });
 
  showSlide(0);
});
 