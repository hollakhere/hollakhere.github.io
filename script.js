document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the active nav link
const links = document.querySelectorAll("nav ul a");
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((link) =>
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id)
        );
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((s) => observer.observe(s));

// Load projects from the backend
async function loadProjects() {
  const list = document.getElementById("project-list");
  try {
    const res = await fetch("/api/projects");
    if (!res.ok) throw new Error("Request failed");
    const projects = await res.json();
    list.textContent = "";

    projects.forEach((p) => {
      const card = document.createElement("div");
      card.className = "card";

      const title = document.createElement("h3");
      title.textContent = p.title;

      const desc = document.createElement("p");
      desc.textContent = p.description;

      const tags = document.createElement("div");
      tags.className = "tags";
      p.tags.forEach((t) => {
        const span = document.createElement("span");
        span.textContent = t;
        tags.appendChild(span);
      });

      const linkWrap = document.createElement("p");
      const a = document.createElement("a");
      a.href = p.github;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "View code on GitHub \u2192";
      linkWrap.appendChild(a);

      card.append(title, desc, tags, linkWrap);
      list.appendChild(card);
    });
  } catch (err) {
    list.textContent = "Projects could not be loaded. Please see my GitHub profile instead.";
  }
}
loadProjects();

// Contact form
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.className = "";
  status.textContent = "Sending...";

  const data = Object.fromEntries(new FormData(form).entries());

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();

    if (!res.ok) throw new Error(result.error || "Something went wrong.");

    status.className = "ok";
    status.textContent = "Thanks! Your message has been sent.";
    form.reset();
  } catch (err) {
    status.className = "err";
    status.textContent = err.message;
  }
});