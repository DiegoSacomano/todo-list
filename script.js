const input = document.querySelector("#input");
const addButton = document.querySelector("#addButton");
const list = document.querySelector("#list")


const valueInput = () => {

    let creatLis = document.createElement("li") //cria o elemento li
    let creatButton = document.createElement("i") //cria o elemento i

    creatButton.classList.add("fa-solid", "fa-xmark") //adiciona as classes do fontawesome no i

    creatLis.innerHTML = input.value //coloca o valor do input dentro do li
    creatLis.appendChild(creatButton) //adiciona o i dentro do li

    list.appendChild(creatLis) //adiciona o li dentro da ul

    input.value = "" //limpa o input após adicionar o li na ul

    creatButton.addEventListener("click", () => { //adiciona o evento de click no i
        list.removeChild(creatLis) //remove o li da ul
    })
    
    creatLis.addEventListener("click", () => {
        creatLis.style.textDecoration = "line-through";
    })
}

addButton.addEventListener("click", valueInput)