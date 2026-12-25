// YOUR DETAILS: edit these
const EMAIL = "you@example.com";
const projects = [
  { title: "My portfolio", type: "website", text: "This site, built with HTML, CSS and JavaScript." },
  { title: "To-do list (sample)", type: "app", text: "Replace with something you have built." },
  { title: "Shop page (sample)", type: "website", text: "Replace with another project of yours." }
];

// Show the projects, optionally filtered by type
const list = document.getElementById("projects-list");
function show(type) {
  list.innerHTML = projects
    .filter(p => type === "all" || p.type === type)
    .map(p => `<article><h3>${p.title}</h3><p>${p.text}</p></article>`)
    .join("");
}
show("all");

document.querySelectorAll(".filters button").forEach(button => {
  button.onclick = () => {
    document.querySelector(".filters .active").classList.remove("active");
    button.classList.add("active");
    show(button.dataset.type);
  };
});

// Light / dark switch
const themeButton = document.getElementById("theme");
themeButton.onclick = () => {
  const dark = document.documentElement.classList.toggle("dark");
  themeButton.textContent = dark ? "Light mode" : "Dark mode";
};

// Contact form: opens the visitor's email app with the message filled in
document.getElementById("form").onsubmit = event => {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Hello from " + name)}&body=${encodeURIComponent(message)}`;
};

document.getElementById("year").textContent = new Date().getFullYear();