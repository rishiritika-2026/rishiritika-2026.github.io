const EMAIL = "you@example.com"; // put your email here

const projects = [
  { title: "My portfolio", type: "website", link: "index.html", text: "My first website." },
  { title: "Shopping page", type: "website", link: "shop.html", text: "A sample shop with a cart." },
  { title: "Calculator", type: "app", link: "calculator.html", text: "A simple calculator." }
];

const list = document.getElementById("projects-list");
function show(type) {
  list.innerHTML = projects
    .filter(p => type === "all" || p.type === type)
    .map(p => `<article><h3><a href="${p.link}">${p.title}</a></h3><p>${p.text}</p></article>`)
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

const themeButton = document.getElementById("theme");
themeButton.onclick = () => {
  const dark = document.documentElement.classList.toggle("dark");
  themeButton.textContent = dark ? "Light mode" : "Dark mode";
};

document.getElementById("form").onsubmit = event => {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Hello from " + name)}&body=${encodeURIComponent(message)}`;
};

