document.getElementById('playerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('playerName').value;
    const readyBtn = document.getElementById('readyBtn');
    readyBtn.querySelector('#readyMessage').textContent = `Ready ${name}?! Time for the QUIZ to begin!`;
    readyBtn.showModal();
});

document.querySelector('.ready-alert-close').addEventListener('click', function() {
    document.getElementById('readyBtn').close();
    window.location.href = 'categories.html'; 
});

/*function validateName(name){
    const name = name.trim();
    if(name.trim == ""){
        alert("Plese enter a name");
    }else if(name.length < 3){
        alert("Name must be atleast 3 characters long");
    }
}*/