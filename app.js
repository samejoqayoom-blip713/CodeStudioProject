
// ===================================
// CODE STUDIO - MAIN APP
// ===================================

// OPEN CODE EDITOR

function openEditor() {
    window.location.href = "editor.html";
}

// OPEN LEARNING PAGE

function openLearn() {
    window.location.href = "learn.html";
}

// OPEN MY PROJECTS

function openProjects() {
    window.location.href = "projects.html";
}

// OPEN COMMUNITY

function openCommunity() {
    alert("Community section is coming soon!");
}

// OPEN PROFILE

function openProfile() {
    alert("Profile section is coming soon!");
}

// SELECT PROGRAMMING LANGUAGE

function selectLanguage(language) {
    localStorage.setItem("selectedLanguage", language);

    if (language === "HTML") {
        window.location.href = "editor.html";
    } else {
        alert(language + " support is coming soon!");
    }
}

// GO TO HOME

function goHome() {
    window.location.href = "index.html";
}
