document.addEventListener("DOMContentLoaded", () => {
    const projectList = document.getElementById("project-list");
    const socialList = document.getElementById("social-list");

    // Sort projects alphabetically by title (A–Z)
    const sortedProjects = [...SITE_DATA.projects].sort((a, b) =>
        a.title.localeCompare(b.title, undefined, { sensitivity: "base" })
    );

    // Render Projects into Table Rows
    sortedProjects.forEach(project => {
        const tr = document.createElement("tr");

        // Column 1: Project Link
        const tdTitle = document.createElement("td");
        const a = document.createElement("a");
        a.href = project.url;
        a.textContent = project.title;
        tdTitle.appendChild(a);

        // Column 2: Category
        const tdCategory = document.createElement("td");
        tdCategory.textContent = project.category || "Misc";

        // Column 3: Description
        const tdDesc = document.createElement("td");
        tdDesc.textContent = project.description || "";

        tr.appendChild(tdTitle);
        tr.appendChild(tdCategory);
        tr.appendChild(tdDesc);
        projectList.appendChild(tr);
    });

    // Render External Links
    SITE_DATA.socials.forEach(link => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        
        a.href = link.url;
        a.textContent = link.name;
        a.target = "_blank";
        a.rel = "noopener noreferrer";

        li.appendChild(a);
        socialList.appendChild(li);
    });
});