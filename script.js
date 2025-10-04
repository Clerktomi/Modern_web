const txt = document.getElementById("szoveg");
const content = "Szabó Tamás";

function type(){
    for (let i = 0; i < content.length; i++) {
    txt.textContent = "";
    setTimeout(() => {
        txt.textContent += content[i];
        if (i === content.length -1){
            setTimeout(() => {
                txt.textContent = "";
                type();
            }, 1000);
        }
    }, 300 * i);
}
}

type();