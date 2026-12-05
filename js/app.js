const readyDialog = document.getElementById('readyBtn');

if (readyDialog) {
    document.querySelector('form').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('playerName').value;
        readyDialog.querySelector('#readyMessage').textContent =
            `Ready ${name}?! Time for the QUIZ to begin!`;
        readyDialog.showModal();
    });

    document.querySelector('.ready-alert-close').addEventListener('click', function() {
        readyDialog.close();
        window.location.href = 'categories.html';
    });
}

const backButton = document.getElementById('category-back');

if (backButton) {
    backButton.addEventListener('click', function() {
        window.location.href = 'index.html';
    });
}

const CATEGORIES = {
    ANIMALS : "animals",
    SPACE: "space",
    ANIME: "anime"
};

if(selected === CATEGORIES.ANIMALS){
    const animQuestions = [
        {
            id: 1,
            question: "Which animal has the strongest bite force among these animals?",
            options: ["Lion", "Spotted Hyena", "Hippopotamus", "Gorilla"],
            answer: "Hippopotamus"
        },
        {
            id: 2,
            question: "Which sea creature has blue blood because it uses a copper-based molecule to carry oxygen?",
            options: ["Octopus", "Dolphin", "Sea turtle", "Jellyfish"],
            answer: "Octopus"
        },
        {
            id: 3,
            question: "What is the only group of mammals capable of true, sustained flight?",
            options: ["Flying squirrels", "Bats", "Sugar gliders", "Lemurs"],
            answer: "Bats"
        },
        {
            id: 4,
            question: "Which bird is famous for being able to fly backwards?",
            options: ["Kingfisher", "Hummingbird", "Falcon", "Woodpecker"],
            answer: "Octopus"
        },
        {
            id: 5,
            question: "Which of these animals is a marsupial?",
            options: ["Meerkat", "Sloth", "Wombat", "Otter"],
            answer: "Wombat"
        },
        {
            id: 6,
            question: "What is the main reason flamingos appear pink?",
            options: ["Their feathers contain pink pigment from birth", "They absorb colour from sunlight", "They eat foods containing carotenoid pigments", "Their skin produces a pink dye"],
            answer: "They eat foods containing carotenoid pigments"
        },
        {
            id: 7,
            question: "Which animal has rectangular pupils that help it see a wide area around itself",
            options: ["Goat", "Tiger", "Owl", "Wolf"],
            answer: "Goat"
        },
        {
            id: 8,
            question: "Which of these animals can regenerate a lost limb?",
            options: ["Axolotl", "Great white shark", "Penguin", "Giant panda"],
            answer: "Axolotl"
        },
        {
            id: 9,
            question: "What is the name of the largest living species of penguin?",
            options: ["King penguin", "Emperor penguin", "Gentoo penguin", "African penguin"],
            answer: "Emperor penguin"
        },
        {
            id: 10,
            question: "Which animal is known to use tools, such as rocks, to crack open shellfish?",
            options: ["Sea otter", "Manatee", "Walrus", "Dugong"],
            answer: "Sea otter"
        },
        {
            id: 11,
            question: "Which mammal can truly fly using its own wings?",
            options: ["Colugo", "Bat", "Flying Squirrel", "Sugar glider"],
            answer: "Bat"
        },
        {
            id: 12,
            question: "What is the largest animal known to have ever lived on Earth?",
            options: ["Colossal squid", "Blue whale", "Whale shark", "African Elephant"],
            answer: "Blue Whale"
        },
        {
            id: 13,
            question: "Which animal is famous for changing its skin colour to communicate and camouflage?",
            options: ["Armadillo", "Meerkat", "Chameleon", "Hedgehog"],
            answer: "Chameleon"
        },
        {
            id: 14,
            question: "Which animal has fingerprints that can look remarkably similar to human fingerprints?",
            options: ["Koala", "Crocodile", "Flamingo", "Goldfish"],
            answer: "Koala"
        },
        {
            id: 15,
            question: "Which animal can sleep while standing up?",
            options: ["Rabbit", "Otter", "Chimpanzee", "Horse"],
            answer: "Horse"
        }
    ]
}
/*function validateName(name){
    const name = name.trim();
    if(name.trim == ""){
        alert("Plese enter a name");
    }else if(name.length < 3){
        alert("Name must be atleast 3 characters long");
    }
}*/