// Vérifie si l'utilisateur est connecté
if (localStorage.getItem("apexUser") !== "connected") {
    // Si non connecté, retour à la page login
    window.location.href = "index.html";
} else {
    // Affiche le nom (on peut le personnaliser plus tard)
    document.getElementById("userName").textContent = "Apex User";
}

// Déconnexion
document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("apexUser");
    window.location.href = "index.html";
});
