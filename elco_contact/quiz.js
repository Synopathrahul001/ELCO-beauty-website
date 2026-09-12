const questions = [

    {
        category: "YOUR UNDERTONE",

        question: "Which jewelry looks best on you?",

        help: "Think about the metal that makes your skin look brighter.",

        answers: [
            {
                text: "Gold & rose gold",
                color: "#D6A85B",
                scores: { warm: 2 }
            },
            {
                text: "Silver & platinum",
                color: "#C7CBD1",
                scores: { cool: 2 }
            },
            {
                text: "Both look equally good",
                color: "#B9A69A",
                scores: { neutral: 2 }
            },
            {
                text: "I'm not sure",
                color: "#D8C2B8",
                scores: { neutral: 1 }
            }
        ]
    },


    {
        category: "NATURAL COLOR",

        question: "Which description best matches your natural lip color?",

        help: "Choose the closest match before applying lipstick.",

        answers: [
            {
                text: "Soft peach or coral",
                color: "#E8A18B",
                scores: { warm: 2, peach: 2 }
            },
            {
                text: "Pink or rosy",
                color: "#C87888",
                scores: { cool: 2, rose: 2 }
            },
            {
                text: "Brown or mauve",
                color: "#916A68",
                scores: { neutral: 2, nude: 2 }
            },
            {
                text: "Deep berry or plum",
                color: "#63364B",
                scores: { cool: 2, berry: 2 }
            }
        ]
    },


    {
        category: "YOUR FAVORITE COLORS",

        question: "Which clothing colors make you feel your best?",

        help: "Pick the palette you naturally reach for.",

        answers: [
            {
                text: "Cream, camel & olive",
                color: "#B89A6B",
                scores: { warm: 2, nude: 1 }
            },
            {
                text: "White, navy & cool pink",
                color: "#8997B5",
                scores: { cool: 2, rose: 1 }
            },
            {
                text: "Beige, taupe & soft brown",
                color: "#A58E82",
                scores: { neutral: 2, nude: 2 }
            },
            {
                text: "Burgundy, plum & jewel tones",
                color: "#713C55",
                scores: { cool: 2, berry: 2 }
            }
        ]
    },


    {
        category: "YOUR NUDE",

        question: "Which nude lipstick sounds most like you?",

        help: "Imagine your perfect everyday lipstick.",

        answers: [
            {
                text: "Caramel nude",
                color: "#B97858",
                scores: { warm: 2, nude: 2 }
            },
            {
                text: "Pink nude",
                color: "#C78E91",
                scores: { cool: 2, rose: 2 }
            },
            {
                text: "Mauve nude",
                color: "#9A7377",
                scores: { neutral: 2, mauve: 2 }
            },
            {
                text: "Brown nude",
                color: "#79534B",
                scores: { warm: 1, nude: 2 }
            }
        ]
    },


    {
        category: "RED LIPSTICK",

        question: "If you wear red lipstick, which red attracts you?",

        help: "Choose the red you would most likely buy.",

        answers: [
            {
                text: "Tomato red",
                color: "#D94A3A",
                scores: { warm: 3, coral: 2 }
            },
            {
                text: "Classic true red",
                color: "#C6283D",
                scores: { neutral: 2, red: 2 }
            },
            {
                text: "Cherry red",
                color: "#B51F48",
                scores: { cool: 3, berry: 1 }
            },
            {
                text: "Wine red",
                color: "#6E2538",
                scores: { cool: 2, berry: 3 }
            }
        ]
    },


    {
        category: "BLUSH",

        question: "Which blush shade do you reach for most?",

        help: "Think about the blush colors that make your complexion glow.",

        answers: [
            {
                text: "Peach",
                color: "#EFA58E",
                scores: { warm: 2, peach: 2 }
            },
            {
                text: "Baby pink",
                color: "#E7A5B6",
                scores: { cool: 2, rose: 2 }
            },
            {
                text: "Mauve",
                color: "#AA777F",
                scores: { neutral: 2, mauve: 2 }
            },
            {
                text: "Terracotta",
                color: "#B8644D",
                scores: { warm: 3, terracotta: 2 }
            }
        ]
    },


    {
        category: "YOUR STYLE",

        question: "How do you usually want your lipstick to look?",

        help: "There is no wrong answer — this helps us understand your style.",

        answers: [
            {
                text: "Fresh & natural",
                color: "#D99D91",
                scores: { nude: 2, peach: 1 }
            },
            {
                text: "Soft & romantic",
                color: "#C77F91",
                scores: { rose: 2, mauve: 1 }
            },
            {
                text: "Sophisticated & polished",
                color: "#99636A",
                scores: { mauve: 2, neutral: 1 }
            },
            {
                text: "Bold & dramatic",
                color: "#74263D",
                scores: { berry: 3, red: 1 }
            }
        ]
    },


    {
        category: "OCCASION",

        question: "Where would you wear your perfect shade most?",

        help: "Choose your most common lipstick moment.",

        answers: [
            {
                text: "Everyday / office",
                color: "#B98A7A",
                scores: { nude: 3 }
            },
            {
                text: "Dates & brunch",
                color: "#C77D8A",
                scores: { rose: 2, peach: 1 }
            },
            {
                text: "Parties & events",
                color: "#9B4056",
                scores: { red: 2, berry: 1 }
            },
            {
                text: "Night out",
                color: "#62253A",
                scores: { berry: 3 }
            }
        ]
    },


    {
        category: "FINAL TOUCH",

        question: "Which lipstick finish feels most like you?",

        help: "Your finish preference helps us complete your beauty profile.",

        answers: [
            {
                text: "Glossy & juicy",
                color: "#D99A9D",
                scores: { peach: 1, rose: 1 }
            },
            {
                text: "Creamy satin",
                color: "#B97878",
                scores: { rose: 1, mauve: 1 }
            },
            {
                text: "Soft matte",
                color: "#995C62",
                scores: { nude: 1, mauve: 1 }
            },
            {
                text: "Velvet matte",
                color: "#67263B",
                scores: { berry: 2, red: 1 }
            }
        ]
    }

];



/* =========================================
   DOM ELEMENTS
========================================= */

const quizIntro = document.getElementById("quizIntro");

const quizBox = document.getElementById("quizBox");

const resultBox = document.getElementById("resultBox");

const startQuiz = document.getElementById("startQuiz");

const answersContainer = document.getElementById("answers");

const questionText = document.getElementById("questionText");

const questionHelp = document.getElementById("questionHelp");

const questionCategory =
    document.getElementById("questionCategory");

const questionNumber =
    document.getElementById("questionNumber");

const progressPercent =
    document.getElementById("progressPercent");

const progressFill =
    document.getElementById("progressFill");

const previousBtn =
    document.getElementById("previousBtn");

const nextBtn =
    document.getElementById("nextBtn");


/* =========================================
   STATE
========================================= */

let currentQuestion = 0;

let selectedAnswers = [];



/* =========================================
   START QUIZ
========================================= */

startQuiz.addEventListener("click", function () {

    quizIntro.classList.add("hidden");

    quizBox.classList.remove("hidden");

    currentQuestion = 0;

    selectedAnswers = [];

    renderQuestion();

});



/* =========================================
   RENDER QUESTION
========================================= */

function renderQuestion() {

    const question = questions[currentQuestion];

    const totalQuestions = questions.length;

    const progress =
        ((currentQuestion + 1) / totalQuestions) * 100;


    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${totalQuestions}`;


    progressPercent.textContent =
        `${Math.round(progress)}%`;


    progressFill.style.width =
        `${progress}%`;


    questionCategory.textContent =
        question.category;


    questionText.textContent =
        question.question;


    questionHelp.textContent =
        question.help;


    answersContainer.innerHTML = "";


    question.answers.forEach((answer, index) => {

        const answerElement =
            document.createElement("label");

        answerElement.className = "answer";


        if (
            selectedAnswers[currentQuestion] === index
        ) {

            answerElement.classList.add("selected");

        }


        answerElement.innerHTML = `

            <input
                type="radio"
                name="question"
                value="${index}"
            >

            <span
                class="color-dot"
                style="background:${answer.color}">
            </span>

            <span class="answer-text">
                ${answer.text}
            </span>

        `;


        answerElement.addEventListener(
            "click",
            function () {

                selectedAnswers[currentQuestion] =
                    index;


                document
                    .querySelectorAll(".answer")
                    .forEach(item =>
                        item.classList.remove("selected")
                    );


                answerElement.classList.add("selected");


                nextBtn.disabled = false;

            }
        );


        answersContainer.appendChild(answerElement);

    });


    previousBtn.disabled =
        currentQuestion === 0;


    nextBtn.disabled =
        selectedAnswers[currentQuestion] === undefined;


    if (
        currentQuestion ===
        questions.length - 1
    ) {

        nextBtn.textContent =
            "Show My Results ✦";

    } else {

        nextBtn.textContent =
            "Next →";

    }

}



/* =========================================
   NEXT BUTTON
========================================= */

nextBtn.addEventListener("click", function () {

    if (
        selectedAnswers[currentQuestion] === undefined
    ) {

        return;

    }


    if (
        currentQuestion <
        questions.length - 1
    ) {

        currentQuestion++;

        renderQuestion();

    } else {

        calculateResult();

    }

});



/* =========================================
   PREVIOUS BUTTON
========================================= */

previousBtn.addEventListener("click", function () {

    if (currentQuestion > 0) {

        currentQuestion--;

        renderQuestion();

    }

});



/* =========================================
   CALCULATE RESULT
========================================= */

function calculateResult() {

    const scores = {

        warm: 0,

        cool: 0,

        neutral: 0,

        nude: 0,

        rose: 0,

        berry: 0,

        peach: 0,

        mauve: 0,

        coral: 0,

        terracotta: 0,

        red: 0

    };


    selectedAnswers.forEach(
        (answerIndex, questionIndex) => {

            const answer =
                questions[questionIndex]
                    .answers[answerIndex];


            Object.entries(answer.scores)
                .forEach(([type, value]) => {

                    scores[type] += value;

                });

        }
    );


    const undertone =
        getUndertone(scores);


    const shade =
        getBestShade(scores, undertone);


    showResult(shade);

}



/* =========================================
   UNDERTONE
========================================= */

function getUndertone(scores) {

    if (
        scores.warm >
        scores.cool &&
        scores.warm >
        scores.neutral
    ) {

        return "warm";

    }


    if (
        scores.cool >
        scores.warm &&
        scores.cool >
        scores.neutral
    ) {

        return "cool";

    }


    return "neutral";

}



/* =========================================
   SHADE MATCHING
========================================= */

function getBestShade(scores, undertone) {

    const shadeScores = {

        nude: scores.nude,

        rose: scores.rose,

        berry: scores.berry,

        peach: scores.peach,

        mauve: scores.mauve,

        coral: scores.coral,

        terracotta: scores.terracotta,

        red: scores.red

    };


    /*
        Give the undertone a little
        extra influence.
    */

    if (undertone === "warm") {

        shadeScores.peach += 2;

        shadeScores.coral += 2;

        shadeScores.terracotta += 2;

    }


    if (undertone === "cool") {

        shadeScores.rose += 2;

        shadeScores.berry += 2;

        shadeScores.mauve += 2;

    }


    if (undertone === "neutral") {

        shadeScores.nude += 2;

        shadeScores.rose += 1;

        shadeScores.mauve += 1;

    }


    const sorted =
        Object.entries(shadeScores)
            .sort((a, b) => b[1] - a[1]);


    return shadeProfiles[sorted[0][0]];

}



/* =========================================
   SHADE PROFILES
========================================= */

const shadeProfiles = {

    nude: {

        title: "Your Perfect Match: Elegant Nude",

        description:
            "Your answers suggest that sophisticated nude shades will give you an effortless, polished look. Think caramel, soft brown and warm beige tones.",

        shades: [

            {
                name: "Caramel Nude",
                description: "Everyday elegance",
                color: "#B8785A"
            },

            {
                name: "Warm Latte",
                description: "Your signature nude",
                color: "#A96852"
            },

            {
                name: "Mocha Rose",
                description: "Polished & chic",
                color: "#8B5A55"
            }

        ]

    },


    rose: {

        title: "Your Perfect Match: Romantic Rose",

        description:
            "Soft rose and pink shades are your sweet spot. These colors bring a fresh, feminine look while complementing cooler and neutral undertones beautifully.",

        shades: [

            {
                name: "Dusty Rose",
                description: "Soft & effortless",
                color: "#C47D88"
            },

            {
                name: "Petal Pink",
                description: "Your signature shade",
                color: "#C97887"
            },

            {
                name: "Rosewood",
                description: "Elegant & timeless",
                color: "#985B65"
            }

        ]

    },


    berry: {

        title: "Your Perfect Match: Luxe Berry",

        description:
            "Rich berry and plum tones are made for your beauty style. They add depth, confidence and a sophisticated statement to your look.",

        shades: [

            {
                name: "Berry Wine",
                description: "Elegant & bold",
                color: "#7A3048"
            },

            {
                name: "Mulberry",
                description: "Your signature shade",
                color: "#68263F"
            },

            {
                name: "Plum Crush",
                description: "Dramatic & chic",
                color: "#54253C"
            }

        ]

    },


    peach: {

        title: "Your Perfect Match: Soft Peach",

        description:
            "Fresh peach and coral shades are your perfect beauty companions. They create a warm, youthful glow and work beautifully for everyday makeup.",

        shades: [

            {
                name: "Peach Nude",
                description: "Fresh everyday color",
                color: "#D9917B"
            },

            {
                name: "Soft Peach",
                description: "Your signature shade",
                color: "#E49A83"
            },

            {
                name: "Coral Glow",
                description: "Fresh & playful",
                color: "#D86E5A"
            }

        ]

    },


    mauve: {

        title: "Your Perfect Match: Modern Mauve",

        description:
            "Mauve is your sweet spot. These balanced pink-brown shades create an effortlessly sophisticated look without feeling too bold.",

        shades: [

            {
                name: "Soft Mauve",
                description: "Understated elegance",
                color: "#A9797E"
            },

            {
                name: "Mauve Rose",
                description: "Your signature shade",
                color: "#98666F"
            },

            {
                name: "Plum Mauve",
                description: "Modern & sophisticated",
                color: "#79505A"
            }

        ]

    },


    terracotta: {

        title: "Your Perfect Match: Warm Terracotta",

        description:
            "Warm terracotta and earthy reds complement your preference for rich, sun-kissed color. These shades look especially beautiful with warm undertones.",

        shades: [

            {
                name: "Soft Terracotta",
                description: "Effortless warmth",
                color: "#B96852"
            },

            {
                name: "Burnt Rose",
                description: "Your signature shade",
                color: "#A95348"
            },

            {
                name: "Cinnamon",
                description: "Rich & confident",
                color: "#914A3E"
            }

        ]

    },


    coral: {

        title: "Your Perfect Match: Vibrant Coral",

        description:
            "Coral shades bring energy and warmth to your beauty look. They're perfect when you want something brighter than a nude without going fully bold.",

        shades: [

            {
                name: "Soft Coral",
                description: "Fresh & feminine",
                color: "#DD806F"
            },

            {
                name: "Coral Crush",
                description: "Your signature shade",
                color: "#D96355"
            },

            {
                name: "Sunset Coral",
                description: "Bright & confident",
                color: "#C95143"
            }

        ]

    },


    red: {

        title: "Your Perfect Match: Classic Red",

        description:
            "You have a taste for timeless color. A sophisticated true red gives your makeup look instant confidence and elegance.",

        shades: [

            {
                name: "Classic Red",
                description: "Timeless elegance",
                color: "#C8323E"
            },

            {
                name: "Ruby Red",
                description: "Your signature shade",
                color: "#B92038"
            },

            {
                name: "Velvet Red",
                description: "Bold & luxurious",
                color: "#8F2637"
            }

        ]

    }

};



/* =========================================
   DISPLAY RESULTS
========================================= */

function showResult(shade) {

    quizBox.classList.add("hidden");

    resultBox.classList.remove("hidden");


    document.getElementById("resultTitle")
        .textContent = shade.title;


    document.getElementById("resultDescription")
        .textContent = shade.description;


    document.getElementById("shadeOneName")
        .textContent = shade.shades[0].name;


    document.getElementById("shadeOneDescription")
        .textContent = shade.shades[0].description;


    document.getElementById("shadeOneColor")
        .style.background =
        shade.shades[0].color;


    document.getElementById("shadeTwoName")
        .textContent = shade.shades[1].name;


    document.getElementById("shadeTwoDescription")
        .textContent = shade.shades[1].description;


    document.getElementById("shadeTwoColor")
        .style.background =
        shade.shades[1].color;


    document.getElementById("shadeThreeName")
        .textContent = shade.shades[2].name;


    document.getElementById("shadeThreeDescription")
        .textContent = shade.shades[2].description;


    document.getElementById("shadeThreeColor")
        .style.background =
        shade.shades[2].color;


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}



/* =========================================
   BACK TO HOME
========================================= */

document.getElementById("homeBtn")
    .addEventListener("click", function () {

        window.location.href = "index.html";

    });



/* =========================================
   EXPLORE SHADES
========================================= */

document.getElementById("shopBtn")
    .addEventListener("click", function () {

        /*
            Change this to your lipstick/product
            page URL.
        */

        window.location.href = "index.html#lipsticks";

    });