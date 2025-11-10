import {task_db} from './task_db.js'
let localStorage_task_db = task_db.task 
localStorage.setItem( 'task_dber' , JSON.stringify(localStorage_task_db))

window.onload = function(){
    update()
}


function update(){
    
    const task_list = document.getElementById('tasks--wrapper')
    const task_db_string = localStorage.getItem("task_dber")
    const task_dber = JSON.parse(task_db_string)

    const task_dbHTML = task_dber.map((el) => {
        return `<div class="task--wrapper" id="task-${el.id}">
                            <h1 class="task__title">${el.title}</h1>
                            <div class="task__content" id="task__content">
                                ${el.content}
                            </div>
                            <div>
                                <form class="edit__task--wrapper">
                                <button type="submit" class="edit__task" value=${el.id}>
                                <i class="fa-solid fa-pencil"></i>
                                </button>
                                </form>

                                <form class="del__task--wrapper" id="del__task--wrapper">
                                <button type="submit" class="del__task" value="del-${el.id}">
                                <i class="fa-solid fa-trash"></i>
                                </button>
                                </form>
                            </div>
                    </div>`
    })
    task_list.innerHTML = task_dbHTML
}



let new__taskBtn = document.getElementById("new__task--btn") // The Modal open btn
let add__taskBtn = document.getElementById("add__task--btn") //submit form btn
let edit__task = document.getElementById("edit-task--wrapper") //submit edit btn
let del__task = document.getElementById("del__task--wrapper") //submit del btn
const task_list = document.getElementById('tasks--wrapper')

let isModalOpen = false

function toggleModal(type){

    if(isModalOpen){
        isModalOpen = false
        
        return document.body.classList.remove(`modal--${type}`)
    }
    isModalOpen = true
    document.body.classList += ` modal--${type}`


}
let id_ct = 0
function addNewTask(){
    event.preventDefault()
    const task_db_string = localStorage.getItem("task_dber")
    const task_dber = JSON.parse(task_db_string)
    const new__taskTitle = document.getElementById('new__task--title').value
    const new__taskContent = document.getElementById('new__task--content').value
    const new__taskForm = document.getElementById('new__task--form')
    console.log(id_ct , task_dber.length)

    task_dber.push({
        "id" : (task_db.length + 1 > id_ct) ? task_db.length + 1 : id_ct ,
        "title" : new__taskTitle,
        "content": new__taskContent 
    })
    localStorage.setItem( 'task_dber' , JSON.stringify(task_dber))
    id_ct += 1
    toggleModal('add')
    update()
    new__taskForm.reset()
}

function editTask(task_id){
    event.preventDefault()
    const task_db_string = localStorage.getItem("task_dber")
    const task_dber = JSON.parse(task_db_string)
    let curr_task = task_dber.find(task => task.id == task_id)

    const edit__taskTitle = document.getElementById('edit__task--title')
    const edit__taskContent = document.getElementById('edit__task--content')
    const edit__taskBtn = document.getElementById('edit__task--btn')
    edit__taskBtn.value = task_id

    edit__taskBtn.value = task_id
    edit__taskTitle.value = curr_task.title 
    edit__taskContent.value = curr_task.content

}
function updateTask(task_id){
    event.preventDefault()
    const task_db_string = localStorage.getItem("task_dber")
    const task_dber = JSON.parse(task_db_string)
    const edit__taskTitle = document.getElementById('edit__task--title').value
    const edit__taskContent = document.getElementById('edit__task--content').value
    const edit__taskForm = document.getElementById('edit__task--form')

    let curr_task = task_dber.find(task => task.id == task_id)
    curr_task.title = edit__taskTitle
    curr_task.content = edit__taskContent
    localStorage.setItem( 'task_dber' , JSON.stringify(task_dber))

    toggleModal('edit')
    update()


}
function delTask(task_id){
    let id = task_id.split('-')[1]
    event.preventDefault()
    const task_db_string = localStorage.getItem("task_dber")
    let task_dber = JSON.parse(task_db_string)

    console.log(task_dber)

    task_dber = task_dber.filter(task => task.id != id)
    localStorage.setItem( 'task_dber' , JSON.stringify(task_dber))
    update()
}

new__taskBtn.addEventListener('click' ,() =>{ toggleModal('add')})
add__taskBtn.addEventListener('click' ,addNewTask)

task_list.addEventListener('click', function(event){
    event.preventDefault()
    const edit__taskBtn = document.getElementById('edit__task--btn')
    let id = Number(event.target.value)
    if(event.target.value && Number.isInteger(id)){
        toggleModal('edit')
        editTask(event.target.value)
    }
    else if(event.target.value){
        delTask(event.target.value)
        
    }
    
})
edit__task.addEventListener('click' ,function(event){
    event.preventDefault()
    const edit__taskBtn = document.getElementById('edit__task--btn')
    if(event.target.value == edit__taskBtn.value ){
        updateTask(event.target.value)

    }
    console.log(event.target.value)
    console.log(edit__taskBtn.value)
})

