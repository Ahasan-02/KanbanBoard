const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const completed = document.querySelector('#completed');
const mainbtn = document.querySelector('#mainbtn')

let taskdata = {}

let dragElem = null;

if(localStorage.getItem("task")){
    const data = JSON.parse(localStorage.getItem("task"));

    for(const col in data ){
        console.log(col,data[col]);
    }
}

function counts(){
    const columns = [todo, progress, completed];
    columns.forEach(coll => {
        const tasks = coll.querySelectorAll('.task');
        const count = coll.querySelector(".right"); 
        count.innerText = tasks.length;

        taskdata[coll.id] = Array.from(tasks).map(t => {
            return{
                title: t.querySelector("h2").innerText,
                description: t.querySelector("p").innerText
            }
        })

        localStorage.setItem("task",JSON.stringify(taskdata));
       

     })
}


function dragEffect(col){

    const tasks = col.querySelectorAll('.task');
    const count = col.querySelector(".right");
    count.innerText = tasks.length;

    tasks.forEach(task => {
        task.addEventListener("drag", (e)=>{
            dragElem = task;
        })
    })

    col.addEventListener("dragenter",(e) => {
        e.preventDefault();
        col.classList.add("hoverover");
    }) 

    col.addEventListener("dragleave",(e) => {
        e.preventDefault();
        col.classList.remove("hoverover");
    }) 

    col.addEventListener("dragover", (e) => {
        e.preventDefault();
    })

    col.addEventListener("drop", (e) =>{
        col.appendChild(dragElem);
        col.classList.remove("hoverover");
        counts();
    })
}

dragEffect(todo);
dragEffect(progress);
dragEffect(completed);


const modalbtn = document.querySelector('#modalbtn')
const modal = document.querySelector('.modal')
const modalbg = document.querySelector(".modal .bg")


mainbtn.addEventListener("click", ()=> {
    modal.classList.toggle("active");
} )

modalbg.addEventListener("click", ()=> {
    modal.classList.remove("active");
})

modalbtn.addEventListener("click", () => {
    const title = document.querySelector("#title").value;
    const desc = document.querySelector("#desc").value;

    const div = document.createElement("div")

    div.classList.add("task");
    div.setAttribute("draggable", "true");

    div.innerHTML= `
        <h2>${title}</h2>
        <p>${desc}</p>
        <button>Delete</button>
    `
    todo.appendChild(div)
    div.addEventListener("drag", (e)=>{
        dragElem = div;
     })

    modal.classList.remove("active");

    counts();

})

