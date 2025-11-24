function verifierLogin() {
    let id = document.getElementById("identifiant").value;
    let pass = document.getElementById("motdepasse").value;

    // Identifiant + mot de passe corrects
    if (id === "12345" && pass === "000000") {
        window.location.href = "Accueil.html"; 
    } else {
        document.getElementById("erreur").innerText = "Identifiant ou mot de passe incorrect";
    }
}

