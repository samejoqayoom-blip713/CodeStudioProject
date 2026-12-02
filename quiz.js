
// ===================================
// CODE STUDIO - HTML QUIZ SYSTEM
// ===================================

const questions = [

    {
        question: "What does HTML stand for?",
        options: [
            "HyperText Markup Language",
            "HighText Machine Language",
            "Hyper Transfer Main Language",
            "Home Tool Markup Language"
        ],
        answer: 0,
        explanation: [
            "Correct! HTML stands for HyperText Markup Language. It structures web page content.",
            "Incorrect. HTML is not called HighText Machine Language.",
            "Incorrect. This is not the official expansion of HTML.",
            "Incorrect. HTML does not stand for Home Tool Markup Language."
        ]
    },

    {
        question: "Which tag creates the largest standard HTML heading?",
        options: [
            "<h6>",
            "<heading>",
            "<h1>",
            "<head>"
        ],
        answer: 2,
        explanation: [
            "Incorrect. h6 creates the smallest standard heading.",
            "Incorrect. <heading> is not a standard HTML heading element.",
            "Correct! <h1> represents the highest-level standard heading.",
            "Incorrect. <head> contains document information, not a visible heading."
        ]
    },

    {
        question: "Which tag is used to create a paragraph?",
        options: [
            "<para>",
            "<p>",
            "<text>",
            "<paragraph>"
        ],
        answer: 1,
        explanation: [
            "Incorrect. <para> is not the standard HTML paragraph tag.",
            "Correct! <p> represents a paragraph.",
            "Incorrect. <text> is not the standard paragraph element.",
            "Incorrect. <paragraph> is not a standard HTML element."
        ]
    },

    {
        question: "Which tag creates a hyperlink?",
        options: [
            "<link>",
            "<href>",
            "<a>",
            "<url>"
        ],
        answer: 2,
        explanation: [
            "Incorrect. <link> usually connects external resources such as stylesheets.",
            "Incorrect. href is an attribute, not an HTML tag.",
            "Correct! <a> creates a hyperlink, usually with an href attribute.",
            "Incorrect. <url> is not a standard HTML hyperlink tag."
        ]
    },

    {
        question: "Which attribute specifies an image's location?",
        options: [
            "href",
            "src",
            "alt",
            "title"
        ],
        answer: 1,
        explanation: [
            "Incorrect. href is commonly used for links.",
            "Correct! src specifies the image resource location.",
            "Incorrect. alt provides alternative text for an image.",
            "Incorrect. title can provide additional information, not the image location."
        ]
    },

    {
        question: "Which tag inserts a line break?",
        options: [
            "<break>",
            "<lb>",
            "<br>",
            "<line>"
        ],
        answer: 2,
        explanation: [
            "Incorrect. <break> is not a standard HTML element.",
            "Incorrect. <lb> is not the standard line-break tag.",
            "Correct! <br> inserts a line break.",
            "Incorrect. <line> is not a standard HTML line-break element."
        ]
    },

    {
        question: "Which HTML element contains visible page content?",
        options: [
            "<head>",
            "<meta>",
            "<body>",
            "<title>"
        ],
        answer: 2,
        explanation: [
            "Incorrect. <head> contains document metadata and resource links.",
            "Incorrect. <meta> provides metadata about the document.",
            "Correct! <body> contains the page's visible content.",
            "Incorrect. <title> defines the browser tab's document title."
        ]
    },

    {
        question: "Which tag creates an unordered list?",
        options: [
            "<ol>",
            "<ul>",
            "<li>",
            "<list>"
        ],
        answer: 1,
        explanation: [
            "Incorrect. <ol> creates an ordered list with numbering.",
            "Correct! <ul> creates an unordered list, usually with bullets.",
            "Incorrect. <li> creates an individual list item.",
            "Incorrect. <list> is not a standard HTML list element."
        ]
    },

    {
        question: "Which attribute provides alternative text for an image?",
        options: [
            "src",
            "href",
            "alt",
            "name"
        ],
        answer: 2,
        explanation: [
            "Incorrect. src specifies the image file location.",
            "Incorrect. href specifies a link destination.",
            "Correct! alt provides alternative text describing an image.",
            "Incorrect. name is not the standard image alternative-text attribute."
        ]
    },

    {
        question: "Which declaration identifies an HTML5 document?",
        options: [
            "<html5>",
            "<!DOCTYPE html>",
            "<document>",
            "<doctype>"
        ],
        answer: 1,
        explanation: [
            "Incorrect. <html5> is not the HTML5 document declaration.",
            "Correct! <!DOCTYPE html> declares an HTML5 document.",
            "Incorrect. <document> is not the HTML5 declaration.",
            "Incorrect. <doctype> is not the correct declaration syntax."
        ]
    }

];

// ===================================
// DISPLAY QUESTIONS
// ===================================

const questionsContainer =
    document.getElementById("questionsContainer");

questions.forEach(function(item, index) {

    const card = document.createElement("div");
    card.className = "question-card";

    let optionsHTML = "";

    item.options.forEach(function(option, optionIndex) {

        optionsHTML += `
            <label class="option">
                <input
                    type="radio"
                    name="question${index}"
                    value="${optionIndex}"
                >
                <span>${option.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</span>
            </label>
        `;

    });

    card.innerHTML = `
        <h3>
            <span class="question-number">
                Q${index + 1}.
            </span>
            ${item.question}
        </h3>

        ${optionsHTML}
    `;

    questionsContainer.appendChild(card);

});

// ===================================
// SUBMIT AND CHECK ANSWERS
// ===================================

const quizForm = document.getElementById("quizForm");

quizForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let score = 0;
    let explanationsHTML = "";

    questions.forEach(function(item, index) {

        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        const selectedAnswer = selected
            ? Number(selected.value)
            : -1;

        const isCorrect = selectedAnswer === item.answer;

        if (isCorrect) {
            score++;
        }

        explanationsHTML += `
            <div class="explanation-card">

                <h3>Question ${index + 1}: ${item.question}</h3>

                <p class="${isCorrect ? "correct-answer" : "wrong-answer"}">
                    ${isCorrect ? "Correct!" : "Incorrect!"}
                </p>

                <p>
                    <strong>Your answer:</strong>
                    ${selectedAnswer === -1
                        ? "Not answered"
                        : item.options[selectedAnswer]}
                </p>

                <p class="correct-answer">
                    <strong>Correct answer:</strong>
                    ${item.options[item.answer]}
                </p>

                ${item.options.map(function(option, optionIndex) {
                    return `
                        <p>
                            <strong>Option ${String.fromCharCode(65 + optionIndex)}:</strong>
                            ${item.explanation[optionIndex]}
                        </p>
                    `;
                }).join("")}

            </div>
        `;

    });

    document.getElementById("score").textContent =
        "Your Score: " + score + " / " + questions.length;

    document.getElementById("explanations").innerHTML =
        explanationsHTML;

    document.getElementById("result").hidden = false;

    document.getElementById("submitBtn").disabled = true;

    document.getElementById("result").scrollIntoView({
        behavior: "smooth"
    });

});

console.log("HTML Quiz is ready!");

