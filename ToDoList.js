const input = document.querySelector('input')
const addText = document.querySelector('.btn')
const boxItem = document.querySelector(".boxText")


const getTodos = () =>{
  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  return todos
}

const saveTodos = (todos) =>{
  localStorage.setItem("todos" , JSON.stringify(todos))
}

const createTodoItem = (text) =>{
  const item = document.createElement("div")
  item.classList.add("item")

  const span = document.createElement("span")
  span.classList.add("span")
  span.textContent = text

  const Delete = document.createElement("button")
  Delete.classList.add("btn")
  Delete.textContent = "Delete"
  Delete.addEventListener("click",()=>{
     item.remove()
     const todos = getTodos().filter(t => t !== span.textContent)
     saveTodos(todos)
  })

  const Edite = document.createElement("button")
  Edite.classList.add("btn")
  Edite.textContent = "Edite"
  Edite.addEventListener("click" , ()=>{
    const result = prompt("Enter Text" , span.textContent)
    if(result){
      span.textContent = result
      
      const todos = getTodos()
      const index = todos.indexOf(text)
      if(index > -1){
        todos[index] = result
        saveTodos(todos)
      }
    }
  })

  item.appendChild(span)
  item.appendChild(Delete)
  item.appendChild(Edite)
  boxItem.appendChild(item)
}

window.addEventListener("DOMContentLoaded" , () =>{
  const todos = getTodos()
  todos.forEach(todo => createTodoItem(todo))
})


const ToDoList = () =>{
  const inputText = input.value.trim()
  if(!inputText) return
  
  createTodoItem(inputText)

  const todos = getTodos()
  todos.push(inputText)
  saveTodos(todos)
  input.value = ""
}

addText.addEventListener("click" , ToDoList)