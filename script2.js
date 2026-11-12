alert("Je suis script2.js")
let maDiv1 = document.getElementById("test");
maDiv1.innerHTML = "Je suis la div modifiée par script2.js";

let maListDeDivUn = document.getElementsByClassName("un");
maListDeDivUn[0].classList.add("test");
maListDeDivUn[1].classList.add("test");
maListDeDivUn[2].classList.add("test");
maListDeDivUn[3].classList.add("test");