let listElement = document.querySelector('#app ul')
let inputElement = document.querySelector('#app input')
let buttonElement = document.querySelector('#app button')

let tarefas = JSON.parse(localStorage.getItem('ListaTarefas')) || [];


function renderTarefas(){
    listElement.innerHTML = ''

    tarefas.map((todo,index)=>{

        let liElement = document.createElement('li')
        let tarefaText = document.createTextNode(todo)

        let linkElement = document.createElement('a')
        let linkText = document.createTextNode('    Excluir')


        let posicao = index

        linkElement.setAttribute('onclick',`deletarTodo(${posicao})`)
        liElement.setAttribute('href','#')
        
        
        linkElement.appendChild(linkText)
        liElement.appendChild(tarefaText)
        liElement.appendChild(linkElement)
        listElement.appendChild(liElement)
    })
}

renderTarefas()

function addTarefas(){
    if(inputElement.value === ''){

        alert('Digite alguma Tarefa')
        return false
    }else{

        let novaTarefa = inputElement.value
        tarefas.push(novaTarefa)
        inputElement.value = ''

        renderTarefas()
        salvarDados()
    }
}


buttonElement.onclick = addTarefas;


function deletarTodo(posicao){
    tarefas.splice(posicao, 1)

    renderTarefas()
    salvarDados()
}

function salvarDados(){
    localStorage.setItem('ListaTarefas',JSON.stringify(tarefas))
}