const receitas = ["Pamonha"];
var rec = document.getElementById("receitas");
var item;

for(i=0;i<rec.children.length;i++) {
    if(rec.children[i].className=="template") {
        item=rec.children[i];
    }
}

function make() {
    for(i=0;i<receitas.length;i++) {
        var newit = item.cloneNode(true);
        var a = newit.querySelector("a");
        var but = a.querySelector("button");
        but.querySelector("img").src = "../Receitas/"+receitas[i]+"/imagens/oqe.webp";
        but.querySelector("p").innerHTML = receitas[i];
        a.href = "../Receitas/"+receitas[i];
        item.parentElement.appendChild(newit);
        newit.style.visibility = "visible";
        newit.className = String(i);
    }
}

make();