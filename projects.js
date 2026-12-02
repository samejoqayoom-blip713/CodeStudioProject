
// ===================================
// CODE STUDIO - MY PROJECTS
// ===================================

const projectsList = document.getElementById("projectsList");

// LOAD SAVED PROJECTS

function loadProjects() {

    projectsList.innerHTML = "";

    let projects = [];

    try {
        projects = JSON.parse(
            localStorage.getItem("codeStudioProjects") || "[]"
        );
    } catch (error) {
        projectsList.innerHTML =
            '<p class="empty-message">Could not load projects.</p>';
        return;
    }

    if (projects.length === 0) {
        projectsList.innerHTML = `
            <div class="empty-message">
                <h3>No Projects Yet</h3>
                <p>Create your first project in Code Studio!</p>
            </div>
        `;
        return;
    }

    projects.forEach(function(project) {

        const card = document.createElement("div");
        card.className = "project-card";

        const title = document.createElement("h3");
        title.textContent = project.name || "Untitled Project";

        const date = document.createElement("p");
        date.className = "project-date";
        date.textContent = project.updatedAt
            ? "Last updated: " +
              new Date(project.updatedAt).toLocaleString()
            : "Saved project";

        const actions = document.createElement("div");
        actions.className = "project-actions";

        const openButton = document.createElement("button");
        openButton.className = "open-btn";
        openButton.textContent = "Open";

        openButton.addEventListener("click", function() {
            localStorage.setItem(
                "codeStudioCurrentProject",
                String(project.id)
            );

            window.location.href =
                "editor.html?projectId=" +
                encodeURIComponent(project.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {

            const confirmDelete = confirm(
                "Are you sure you want to delete this project?"
            );

            if (!confirmDelete) return;

            const updatedProjects = projects.filter(
                item => item.id !== project.id
            );

            localStorage.setItem(
                "codeStudioProjects",
                JSON.stringify(updatedProjects)
            );

            loadProjects();
        });

        actions.appendChild(openButton);
        actions.appendChild(deleteButton);

        card.appendChild(title);
        card.appendChild(date);
        card.appendChild(actions);

        projectsList.appendChild(card);
    });
}

// START PAGE

loadProjects();
