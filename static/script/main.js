document.addEventListener("DOMContentLoaded", () => {
    const projectList = document.getElementById("project-list");
    const socialList = document.getElementById("social-list");
    const categoryFilter = document.getElementById("category-filter");

    // Filter out hidden projects and sort alphabetically by title (A–Z)
    const visibleProjects = SITE_DATA.projects
        .filter(project => !project.hidden)
        .sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" }));

    // Populate category filter options dynamically
    const categories = ["All", ...new Set(visibleProjects.map(p => p.category || "Misc"))];
    categoryFilter.innerHTML = "";
    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });

    function renderProjects(selectedCategory = "All") {
        projectList.innerHTML = "";

        const filtered = selectedCategory === "All"
            ? visibleProjects
            : visibleProjects.filter(p => (p.category || "Misc") === selectedCategory);

        filtered.forEach(project => {
            const tr = document.createElement("tr");

            // Column 1: Project Link + Optional [Code] Link
            const tdTitle = document.createElement("td");
            const a = document.createElement("a");
            a.href = project.url;
            a.textContent = project.title;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            tdTitle.appendChild(a);

            if (project.repo && project.repo !== project.url) {
                const space = document.createTextNode(" ");
                const repoLink = document.createElement("a");
                repoLink.href = project.repo;
                repoLink.textContent = "[Code]";
                repoLink.className = "repo-link";
                repoLink.target = "_blank";
                repoLink.rel = "noopener noreferrer";
                tdTitle.appendChild(space);
                tdTitle.appendChild(repoLink);
            }

            // Column 2: Category
            const tdCategory = document.createElement("td");
            tdCategory.textContent = project.category || "Misc";

            // Column 3: Tech Stack
            const tdTech = document.createElement("td");
            tdTech.textContent = Array.isArray(project.tags) ? project.tags.join(", ") : (project.tags || "");

            // Column 4: Description
            const tdDesc = document.createElement("td");
            tdDesc.textContent = project.description || "";

            tr.appendChild(tdTitle);
            tr.appendChild(tdCategory);
            tr.appendChild(tdTech);
            tr.appendChild(tdDesc);
            projectList.appendChild(tr);
        });
    }

    // Initial render
    renderProjects("All");

    // Re-render when filter changes
    categoryFilter.addEventListener("change", (e) => {
        renderProjects(e.target.value);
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
