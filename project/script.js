
// DARK AND LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function() {
        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeToggle.textContent = "🌙 Dark Mode";
        } else {
            themeToggle.textContent = "☀️ Light Mode";
        }
    });
}
// SAFETY TIPS SEARCH

const tipSearch = document.getElementById("tipSearch");
const tipCards = document.querySelectorAll(".tip-card");
const noTips = document.getElementById("noTips");
const searchMessage = document.getElementById("searchMessage");

if (tipSearch) {
    tipSearch.addEventListener("input", function () {
        const searchText = tipSearch.value.toLowerCase().trim();
        let visibleCount = 0;

        tipCards.forEach(function (card) {
            const cardText = card.textContent.toLowerCase();

            if (cardText.includes(searchText)) {
                card.style.display = "block";
                visibleCount++;
            } else {
                card.style.display = "none";
            }
        });

        noTips.hidden = visibleCount !== 0;

        if (searchText === "") {
            searchMessage.textContent = "Showing all safety tips.";
        } else {
            searchMessage.textContent =
                visibleCount + " safety tip(s) found.";
        }
    });
}
// CYBER QUIZ

const cyberQuiz = document.getElementById("cyberQuiz");
const quizResult = document.getElementById("quizResult");

if (cyberQuiz) {
    cyberQuiz.addEventListener("submit", function(event) {
        event.preventDefault();

        const answers = {
            q1: "b",
            q2: "c",
            q3: "b",
            q4: "a",
            q5: "c"
        };

        let score = 0;
        let unanswered = [];

        for (let question in answers) {
            const selected = cyberQuiz.querySelector(
                'input[name="' + question + '"]:checked'
            );

            if (!selected) {
                unanswered.push(question);
            } else if (selected.value === answers[question]) {
                score++;
            }
        }

        if (unanswered.length > 0) {
            quizResult.textContent =
                "Please answer all five questions before submitting.";
            return;
        }

        let message = "";

        if (score === 5) {
            message = "Excellent! You are a Cyber Security Star! 🌟";
        } else if (score >= 3) {
            message = "Good job! You understand the basics of cyber safety. 👍";
        } else {
            message = "Keep learning! Review the Safety Tips page and try again. 📚";
        }

        quizResult.textContent =
            "Your score: " + score + " out of 5. " + message;
    });
}


// PASSWORD STRENGTH CHECKER

const passwordInput = document.getElementById("passwordInput");
const showPassword = document.getElementById("showPassword");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

if (passwordInput) {

    passwordInput.addEventListener("input", function() {
        const password = passwordInput.value;
        let score = 0;

        if (password.length === 0) {
            strengthBar.style.width = "0%";
            strengthText.textContent = "Password strength: Not checked";
            return;
        }

        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        let strength = "";
        let percentage = 0;

        if (score <= 1) {
            strength = "Weak";
            percentage = 20;
        } else if (score === 2) {
            strength = "Fair";
            percentage = 40;
        } else if (score === 3) {
            strength = "Good";
            percentage = 60;
        } else if (score === 4) {
            strength = "Strong";
            percentage = 80;
        } else {
            strength = "Very Strong";
            percentage = 100;
        }

        strengthBar.style.width = percentage + "%";
        strengthText.textContent = "Password strength: " + strength;
    });
}


// SHOW OR HIDE PASSWORD

if (passwordInput && showPassword) {
    showPassword.addEventListener("change", function() {
        if (showPassword.checked) {
            passwordInput.type = "text";
        } else {
            passwordInput.type = "password";
        }
    });
}
