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
/*function validateName(name){
    const name = name.trim();
    if(name.trim == ""){
        alert("Plese enter a name");
    }else if(name.length < 3){
        alert("Name must be atleast 3 characters long");
    }
}*/