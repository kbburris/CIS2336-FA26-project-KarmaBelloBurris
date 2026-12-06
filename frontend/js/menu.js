// Dynamic navigation menu.
// The menu is stored as an array of objects and built with DOM methods on every page.
// Each page's <body> has an id (home, about, reserve, faq, references) that is matched
// against the "page" property to highlight the current page.

const menuItems = [
  { label: "Home", href: "index.html", page: "home" },
  { label: "About Us", href: "about.html", page: "about" },
  { label: "Reserve", href: "reservation.html", page: "reserve" },
  { label: "FAQ", href: "faq.html", page: "faq" }
];

function buildMenu() {
  const menu = document.getElementById("menu");

  for (let item of menuItems) {
    const li = document.createElement("li");
    const link = document.createElement("a");

    link.textContent = item.label;
    link.href = item.href;

    if (document.body.id === item.page) {
      link.classList.add("active");
    }

    li.appendChild(link);
    menu.appendChild(li);
  }
}

document.addEventListener("DOMContentLoaded", buildMenu);
