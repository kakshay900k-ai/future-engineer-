const questions = [
    {
        category: "Introduction",
        question: "Tell me about yourself.",
        answer: "My name is [Your Name]. I am an engineering student. I have an interest in programming and technology. I am a quick learner and hardworking person. I want to improve my technical skills and build a successful career."
    },
    {
        category: "Introduction",
        question: "Why should we hire you?",
        answer: "You should hire me because I am dedicated, hardworking and eager to learn. I have basic technical knowledge and I am ready to improve my skills and contribute to the organization."
    },
    {
        category: "Introduction",
        question: "Introduce yourself in one minute.",
        answer: "Good morning. My name is [Your Name]. I am pursuing engineering in Computer Science. My interests include programming, problem-solving and learning new technologies. My goal is to become a skilled software professional."
    },
    {
        category: "Personal",
        question: "What are your strengths?",
        answer: "My strengths are that I am a quick learner, hardworking, responsible and a good team player."
    },
    {
        category: "Personal",
        question: "What is your weakness?",
        answer: "Sometimes I spend extra time checking my work. However, I am learning to manage my time better and focus on priorities."
    },
    {
        category: "Personal",
        question: "How do you handle pressure?",
        answer: "I stay calm, understand the problem, divide the work into smaller tasks and complete them according to priority."
    },
    {
        category: "Personal",
        question: "Are you a team player?",
        answer: "Yes, I enjoy working in a team. I respect other people's ideas, communicate clearly and cooperate to achieve common goals."
    },
    {
        category: "Career",
        question: "Where do you see yourself in five years?",
        answer: "In five years, I see myself as a skilled professional with strong technical knowledge, practical experience and the ability to take responsibility."
    },
    {
        category: "Career",
        question: "Why did you choose engineering?",
        answer: "I chose engineering because I enjoy technology, logical thinking and solving real-world problems."
    },
    {
        category: "Career",
        question: "What are your career goals?",
        answer: "My career goal is to become a successful software professional, improve my technical abilities and contribute to meaningful projects."
    },
    {
        category: "Career",
        question: "Why do you want to join our company?",
        answer: "I want to join your company because it can provide opportunities to learn, develop professional skills and work with experienced people."
    },
    {
        category: "Skills",
        question: "Which programming languages do you know?",
        answer: "I have knowledge of programming languages such as Python, C and Java. I am continuously practicing to improve my programming skills."
    },
    {
        category: "Skills",
        question: "How do you learn new technologies?",
        answer: "I use online tutorials, documentation, practical coding exercises and small projects to learn new technologies."
    },
    {
        category: "Skills",
        question: "What is your favorite subject?",
        answer: "My favorite subject is Computer Science because I enjoy learning programming, data structures and problem-solving."
    },
    {
        category: "Skills",
        question: "Do you have any questions for us?",
        answer: "Yes. I would like to know about the learning opportunities, training process and career growth available for freshers in your organization."
    }
];

const container = document.getElementById("questionContainer");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.getElementById("noResults");

let activeCategory = "All";

function displayQuestions() {

    const searchText = searchInput.value.toLowerCase();

    const filteredQuestions = questions.filter(item => {

        const matchesCategory =
            activeCategory === "All" ||
            item.category === activeCategory;

        const matchesSearch =
            item.question.toLowerCase().includes(searchText) ||
            item.answer.toLowerCase().includes(searchText) ||
            item.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    container.innerHTML = "";

    document.getElementById("totalQuestions").textContent =
        filteredQuestions.length;

    noResults.hidden = filteredQuestions.length !== 0;

    filteredQuestions.forEach((item, index) => {

        const card = document.createElement("div");
        card.className = "question-card";

        const number = document.createElement("div");
        number.className = "question-number";
        number.textContent = `QUESTION ${index + 1}`;

        const category = document.createElement("span");
        category.className = "category-label";
        category.textContent = item.category;

        const title = document.createElement("h3");
        title.textContent = item.question;

        const answer = document.createElement("p");
        answer.className = "answer";
        answer.textContent = item.answer;

        const button = document.createElement("button");
        button.className = "answer-btn";
        button.textContent = "Show Answer";

        button.addEventListener("click", () => {
            answer.classList.toggle("show");

            button.textContent = answer.classList.contains("show")
                ? "Hide Answer"
                : "Show Answer";
        });

        card.append(number, category, title, answer, button);
        container.appendChild(card);
    });
}

searchInput.addEventListener("input", displayQuestions);

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        activeCategory = button.dataset.category;

        displayQuestions();
    });
});

displayQuestions();