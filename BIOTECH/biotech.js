

function toggleMenu() {
    const navLinks = document.getElementById("navLinks");

    if (navLinks) {
        navLinks.classList.toggle("active");
    }
}


document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        const navLinks = document.getElementById("navLinks");
        
        if (navLinks) {
            navLinks.classList.remove("active");
        }
    });
});




const surveyForm = document.getElementById("surveyForm");

if (surveyForm) {
    surveyForm.addEventListener("submit", function(event) {

       
        event.preventDefault();

        const name = document.getElementById("surveyName").value.trim();
        const opinion = document.getElementById("surveyOpinion").value;
        const reason = document.getElementById("surveyReason").value.trim();

        const surveyMessage = document.getElementById("surveyMessage");

        
        if (name === "" || opinion === "" || reason === "") {
            surveyMessage.textContent = "Please complete all survey fields.";
            return;
        }

       
        surveyMessage.textContent =
            "Thank you, " + name + "! " +
            "Your answer: " + opinion + ". " +
            "Your explanation: " + reason;

        
        surveyForm.reset();
    });
}




const quizForm = document.getElementById("quizForm");

if (quizForm) {
    quizForm.addEventListener("submit", function(event) {

    
        event.preventDefault();

       
        const answers = {
            q1: "a",
            q2: "b",
            q3: "c",
            q4: "d",
            q5: "b",
            q6: "b",
            q7: "c",
            q8: "a",
            q9: "b",
            q10: "c"
        };

        let score = 0;
        const totalQuestions = 10;

       
        for (let question in answers) {

            const selected = document.querySelector(
                'input[name="' + question + '"]:checked'
            );

            if (selected && selected.value === answers[question]) {
                score++;
            }
        }

        const result = document.getElementById("quizResult");

        result.textContent =
            "Your Score: " + score + " / " + totalQuestions;

        if (score === totalQuestions) {
            result.textContent += " — Excellent! Perfect score!";
        } else if (score >= 3) {
            result.textContent += " — Good job! Keep learning!";
        } else {
            result.textContent += " — Keep practicing!";
        }
    });
}

