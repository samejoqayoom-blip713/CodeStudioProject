
// ===================================
// CODE STUDIO - EDITOR ENGINE
// ===================================

const htmlEditor = document.getElementById("htmlCode");
const cssEditor = document.getElementById("cssCode");
const jsEditor = document.getElementById("jsCode");

const preview = document.getElementById("preview");
const consoleOutput = document.getElementById("consoleOutput");

const runBtn = document.getElementById("runBtn");
const saveBtn = document.getElementById("saveBtn");
const projectNameInput = document.getElementById("projectName");

let currentProjectId = null;

// ===================================
// RUN CODE
// ===================================

function runCode() {

    const html = htmlEditor.value;
    const css = cssEditor.value;
    const js = jsEditor.value;

    consoleOutput.textContent = "Running code...";

    const previewCode = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">

<style>
${css}
</style>

</head>

<body>

${html}

<script>

(function() {

    // Capture console messages

    const originalLog = console.log;

    console.log = function(...args) {

        parent.postMessage({
            type: "console",
            message: args.map(String).join(" ")
        }, "*");

        originalLog.apply(console, args);
    };

    // Capture JavaScript errors

    window.onerror = function(message) {

        parent.postMessage({
            type: "error",
            message: String(message)
        }, "*");

    };

    // Run user JavaScript as a global script

    try {

        const userScript = document.createElement("script");

        userScript.textContent = ${JSON.stringify(js)};

        document.body.appendChild(userScript);

    } catch(error) {

        parent.postMessage({
            type: "error",
            message: error.message
        }, "*");

    }

})();

<\/script>

</body>
</html>
`;

    preview.srcdoc = previewCode;
}

// ===================================
// CONSOLE
// ===================================

window.addEventListener("message", function(event) {

    if (event.source !== preview.contentWindow) {
        return;
    }

    const data = event.data;

    if (!data || !data.type) {
        return;
    }

    if (data.type === "console") {
        consoleOutput.textContent += "\n> " + data.message;
    }

    if (data.type === "error") {
        consoleOutput.textContent += "\nError: " + data.message;
    }

});

// ===================================
// LOAD PROJECT
// ===================================

function loadProject() {

    const params = new URLSearchParams(
        window.location.search
    );

    const projectId = params.get("projectId");

    if (!projectId) return;

    try {

        const projects = JSON.parse(
            localStorage.getItem("codeStudioProjects") || "[]"
        );

        const project = projects.find(
            item => String(item.id) === String(projectId)
        );

        if (!project) {
            alert("Project not found!");
            return;
        }

        currentProjectId = project.id;

        projectNameInput.value = project.name || "Untitled Project";
        htmlEditor.value = project.html || "";
        cssEditor.value = project.css || "";
        jsEditor.value = project.js || "";

    } catch(error) {
        alert("Could not load project: " + error.message);
    }

}

// ===================================
// SAVE PROJECT
// ===================================

function saveProject() {

    const projectName = projectNameInput.value.trim();

    if (!projectName) {
        alert("Please enter a project name!");
        return;
    }

    try {

        const projects = JSON.parse(
            localStorage.getItem("codeStudioProjects") || "[]"
        );

        let index = projects.findIndex(
            project =>
                currentProjectId !== null &&
                String(project.id) === String(currentProjectId)
        );

        if (index === -1) {
            index = projects.findIndex(
                project => project.name === projectName
            );
        }

        const project = {
            id: index >= 0 ? projects[index].id : Date.now(),
            name: projectName,
            html: htmlEditor.value,
            css: cssEditor.value,
            js: jsEditor.value,
            updatedAt: new Date().toISOString()
        };

        if (index >= 0) {
            projects[index] = project;
        } else {
            projects.push(project);
        }

        localStorage.setItem(
            "codeStudioProjects",
            JSON.stringify(projects)
        );

        currentProjectId = project.id;

        alert("Project saved successfully!");

    } catch(error) {
        alert("Could not save project: " + error.message);
    }

}

// ===================================
// BUTTON EVENTS
// ===================================

runBtn.addEventListener("click", runCode);
saveBtn.addEventListener("click", saveProject);

// ===================================
// START EDITOR
// ===================================

loadProject();
runCode();
