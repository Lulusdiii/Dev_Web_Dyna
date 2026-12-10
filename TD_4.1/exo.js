var compteur = 0;
var compteur2 = 0;

var Madiv = document.getElementById("Methode2");
Madiv.addEventListener("click", UneProcedureQuiChangeLeText);

Madiv = document.getElementById("Methode3");
Madiv.addEventListener("mouseover", UneProcedureQuiSurvole);
Madiv.addEventListener("mouseout", UneProcedureQuiCache);

Madiv = document.getElementById("Methode4");
Madiv.addEventListener("keydown", UneProcedureQuiEcrit);


function UneProcedureQuiEcrit(evenement) {
    evenement.target.innerHTML="On a appuyé sur : "+evenement.key;
}

function UneProcedureQuiChangeLeText(evenement) {
    compteur++;
    evenement.target.innerHTML="On m'a cliqué dessus"+compteur+" fois";
    evenement.target.className = "divD divClique";
}

function UneProcedureQuiSurvole(evenement) {
    compteur2++;
    evenement.target.innerHTML="On m'a survolé"+compteur2+" fois";
    evenement.target.style.visibility = "hidden";
}

function UneProcedureQuiCache(evenement) {
    evenement.target.style.visibility = "visible";
    evenement.target.innerHTML = "Survole moi dessus";
}

