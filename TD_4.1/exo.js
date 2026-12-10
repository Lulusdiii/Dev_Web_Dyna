var MaDiv = document.getElementById("MaDivNum1");

MaDiv.addEventListener("click", UneprocedureQuiChangeLeText);

function UneprocedureQuiChangeLeText(evenement) {
    evenement.target.innerHTML = "On m'a cliqué dessus";
}