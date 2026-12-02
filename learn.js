
// ===================================
// CODE STUDIO - LEARNING HUB
// ===================================

function openLesson(language) {

    const lessons = {
        html: "lesson.html",
        css: "css-lesson.html",
        javascript: "javascript-lesson.html"
    };

    const page = lessons[language];

    if (page) {
        window.location.href = page;
    }
}

console.log("Learning Hub is ready!");
