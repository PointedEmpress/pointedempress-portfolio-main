document.addEventListener("DOMContentLoaded", function () {
  console.log("JS is connected!");

  // ---- Greeting button + message ----
  const greetBtn = document.getElementById("greetBtn");
  const message = document.getElementById("message");

  if (greetBtn && message) {
    console.log("Greeting button found!");

    greetBtn.addEventListener("click", function () {
      const showClass = "show-message";
      const isShowing = message.classList.contains(showClass);

      // Restart the pulse on every click
      greetBtn.classList.remove("pulse");
      void greetBtn.offsetWidth; //this will force the reflow
      greetBtn.classList.add("pulse");


      if (!isShowing) {
        // SHOW
        message.textContent =
          "Welcome to my corner of the interwebs! This is a site I built from nothing into what you see now. Thank you for being here and I hope you enjoy your stay ~ Elizabeth";
        message.classList.add(showClass);
        
      } else {
        //hide (fade out first)
        message.classList.remove(showClass);

        setTimeout(function () {
          message.textContent = "";
        }, 400) // matches CSS transition time
      }
    });
  }

  // ---- Accordion ----
  const accordionBtn = document.querySelector(".accordion-btn");
  const accordionContent = document.querySelector(".accordion-content");

  if (accordionBtn && accordionContent) {
    accordionBtn.addEventListener("click", function () {
      accordionContent.classList.toggle("open");
    });
  }

  // ---- Quick facts (dynamic list) ----
  const factsList = document.getElementById("factsList");

  if (factsList) {
    factsList.innerHTML = "";

    const facts = [
      "Aspiring Full-Stack Developer",
      "Full-time Bartender",
      "Gamer",
      "At-home Chef-wannabe",
    ];
    
    facts.forEach(function (fact) {
      const li = document.createElement("li");
      li.textContent = fact;
      factsList.appendChild(li);
    });
  }
//---CIPHER PAGE PROJECT CARDS (runs only if container exists)---//
  const projectsContainer = document.getElementById("projects");

  if (projectsContainer) {
    console.log("Projects container found!");

    const projects = [
      {
        title: "Portfolio Dashboard",
        description: "Multi-page HTML/CSS site built from scratch.",
        status: "In Progress",
        link: "index.html",
        tags: ["HTML", "CSS", "JavaScript"],
      },
      {
        title: "React Front-End App",
        description: "Learning component structure and state management.",
        status: "Learning",
        link: "",
        tags: ["React", "JavaScript"],
      },
      {
        title: "Cocktail Database",
        description: "Future searchable database of cocktail recipes.",
        status: "Planned",
        link: "",
        tags: ["JavaScript", "Data"],
      },
    ];

    function renderProjects(projectArray) {
      projectsContainer.innerHTML = "";

      projectArray.forEach(function (project) {
        const card = document.createElement("div");
        card.classList.add("project-card");

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const status = document.createElement("p");
        status.classList.add("project-status");
        status.textContent = project.status;

        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(status);

        if (project.link) {
          const a = document.createElement("a");
          a.href = project.link;
          a.textContent = "View";
          a.classList.add("project-link");
          card.appendChild(a);
        }

        if (project.tags && project.tags.length > 0) {
          const tagsWrap = document.createElement("div");
          tagsWrap.classList.add("tags");

          project.tags.forEach(function (tag) {
            const span = document.createElement("span");
            span.classList.add("tag");
            span.textContent = tag;
            tagsWrap.appendChild(span);
          });

          card.appendChild(tagsWrap);
        }

        projectsContainer.appendChild(card);
      });
    }

    renderProjects(projects);
  }
});
