document.addEventListener("DOMContentLoaded", () => {
    const projectList = document.getElementById("project-list");
    const socialList = document.getElementById("social-list");

    const sortedProjects = [...SITE_DATA.projects].sort((a, b) =>
        a.title.localeCompare(b.title, undefined, { sensitivity: "base" })
    );

    // Render Projects
    sortedProjects.forEach(project => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        
        a.href = project.url;
        a.textContent = project.title;
        
        if (project.description) a.title = project.description; 

        li.appendChild(a);
        projectList.appendChild(li);
    });

    // Render External Links
    SITE_DATA.socials.forEach(link => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        
        a.href = link.url;
        a.textContent = link.name;
        a.target = "_blank"; // Opens external profiles in a new tab
        a.rel = "noopener noreferrer";

        li.appendChild(a);
        socialList.appendChild(li);
    });
});