const ings = document.getElementById("ingredientes");
var ingitem

for(i=0;i<ings.children.length;i++) {
    if(ings.children[i].className=="template") {
        ingitem=ings.children[i]
    }
}

const ut = document.getElementById("utensilhos");
var utitem

for(i=0;i<ut.children.length;i++) {
    if(ut.children[i].className=="template") {
        utitem=ut.children[i]
    }
}

const ingredientes = {
    0 : [12, "espigas de milho verde (com a palha)", "Milho.png"],
    1 : [1, "copo com água", "agua.webp"],
    2 : [2, "xícaras de açúcar", "acucar.png"],
    3 : [1, "xícara de coco ralado fino", "coco-ralado.png"],
    4 : [1, "pitada de sal", "sal.png"]
}
const utensilhos = {
    0 : ["liquidificador", "liquidificador.png"],
    1 : ["panela", "panela.webp"],
    2 : ["escumadeira", "escumadeira.webp"],
    3 : ["espatula de silicone", "espatula.png"]
}

function make(table, item, what) {
    for(i = 0; i < Object.keys(table).length; i++) {
        var newit = item.cloneNode(true);
        item.parentElement.appendChild(newit);
        newit.style.visibility = "visible";
        newit.className = "Ing"+String(i);
        if(what == "ingredientes") {
            newit.querySelector(".itemname").innerHTML = String(table[i][0])+" "+table[i][1];
        } else {
            newit.querySelector(".itemname").innerHTML = String(table[i][0]);
        }
        if(what == "ingredientes") {
            if(table[i][2] != null) {
                    newit.querySelector(".itemimage").src = "../../imagens/"+what+"/"+table[i][2]
            } else {
                newit.querySelector(".itemimage").src = "../../imagens/unknown.png"
            }
        } else {
            if(table[i][1] != null) {
                newit.querySelector(".itemimage").src = "../../imagens/"+what+"/"+table[i][1]
            } else {
                newit.querySelector(".itemimage").src = "../../imagens/unknown.png"
            }
        }
    }
}

make(ingredientes, ingitem, "ingredientes");
make(utensilhos, utitem, "utensilhos");