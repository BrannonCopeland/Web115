let tasks = []
let nextId = 1

const form = document.getElementById("taskForm")
const listDiv = document.getElementById("taskmanager")

form.addEventListener("submit", e =>{
  e.preventDefault()

  const name = document.getElementById("taskName").value.trim()
  const priority = document.getElementById("priority").value
  const important = document.getElementById("important").checked
  const completed = document.getElementById("completed").checked

  if(name===""){alert("Enter a task");return}

  tasks.push({
    id: nextId++,
    name,
    priority,
    isImportant: important,
    isCompleted: completed,
    date: new Date().toLocaleString()
  })

  form.reset()
  document.getElementById("priority").value="Medium"

  render()
  console.log(JSON.stringify(tasks))
})

function render(){
  if(tasks.length===0){listDiv.innerHTML="No tasks";return}

  let html=""

  tasks.forEach(t=>{
    html+=`
      <div class="task" data-id="${t.id}">
        <div>
          <div class="name">${t.name}</div>
          <div class="info">${t.priority} • ${t.date} ${t.isImportant?"• Important":""}</div>
        </div>
        <div class="buttons">
          <label><input type="checkbox" class="done" ${t.isCompleted?"checked":""}>Done</label>
          <button class="delete">X</button>
        </div>
      </div>
    `
  })

  listDiv.innerHTML=html

  tasks.forEach(t=>{
    const div=document.querySelector(`.task[data-id='${t.id}']`)
    const text=div.querySelector(".name")

    text.style.color="#000"
    text.style.textDecoration="none"
    div.style.borderLeft="4px solid transparent"

    if(t.isImportant) text.style.color="red"
    if(t.isCompleted) text.style.textDecoration="line-through"

    if(t.priority==="High") div.style.borderLeft="4px solid red"
    if(t.priority==="Medium") div.style.borderLeft="4px solid orange"
    if(t.priority==="Low") div.style.borderLeft="4px solid green"
  })
}

listDiv.addEventListener("click",e=>{
  const div=e.target.closest(".task")
  if(!div)return
  const id=+div.dataset.id

  if(e.target.classList.contains("delete")){
    tasks=tasks.filter(t=>t.id!==id)
    render()
    console.log(JSON.stringify(tasks))
  }

  if(e.target.classList.contains("done")){
    tasks.find(t=>t.id===id).isCompleted=e.target.checked
    render()
    console.log(JSON.stringify(tasks))
  }
})

render()
