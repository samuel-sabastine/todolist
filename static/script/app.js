const btnAdd = document.getElementById("btn_add")
const listBase = document.getElementById("list_base")
const searchInput = document.getElementById("search_input")
const toggleBtn = document.getElementById("toggle_btn")
const listSection = document.getElementById("list_section")
const darkToggle = document.getElementById("dark_toggle")
const lightToggle = document.getElementById("light_toggle")



class listManager {
    constructor() {
        this.task_list = [];

    }
    getTask() {

    }
    addTask() {
        const taskObj = {
            task: "",
            completed: false,
            date: new Date().toISOString()
        };
        this.task_list.push(taskObj);
        this.renderAddTask()
        console.table(this.task_list);


    }
    task(task) {
        const div = document.createElement("div");
        const p = document.createElement("p");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        p.textContent = task
        div.classList.add("taskContainer")


        div.append(checkbox, p);


        listBase.append(div);
    }
    addTaskContanier(task, index) {
        const taskInput = document.createElement("input");
        const span = document.createElement("span");


        const btnCancel = document.createElement("button");

        const btnSave = document.createElement("button")
        const toggleBtn =

            btnCancel.textContent = "Cancel"
        btnSave.textContent = "save"

        btnCancel.classList.add("cancel_btn")
        btnSave.classList.add("save_btn")


        btnSave.addEventListener("click", () => {
            this.saveList(taskInput.value, index);
            taskInput.remove();
            btnCancel.remove();
            btnSave.remove();


        });
        btnCancel.addEventListener("click", () => {
            taskInput.remove()
            btnCancel.remove()
            btnSave.remove()
        })
        taskInput.type = "text";

        taskInput.classList.add("text_input")
        span.append(taskInput, btnSave, btnCancel)
        listBase.append(span);

    }

    renderAddTask() {
        const index = this.task_list.length - 1
        const obj = this.task_list[index]
        console.log(obj)
        this.addTaskContanier(obj.task, index);

    }
    renderTask(task = this.task_list) {
        listBase.innerHTML = ""
        task.forEach((Data, index) => {
            this.task(Data.task);

        });
    }
    saveList(task, index) {
        this.task_list[index].task = task;
        this.renderTask();
    }
    searchTasks(query) {
        const filtered = this.task_list.filter((t) => t.task.toLowerCase().includes(query.toLowerCase()))
        this.renderTask(filtered)
    }
    deleteTask() {

    }

    updateTask() {

    }

}
const tasskManager = new listManager();
class UImanager {
    constructor() {
        this.isToggle = false
        darkToggle.style.display = "block"
        lightToggle.style.display = "none"


    }
    darkMode() {
        listSection.style.backgroundColor = "black"
        this.isToggle = true
        lightToggle.style.display = "block"
        darkToggle.style.display = "none"
    }
    toggle() {
        if (this.isToggle === fales) {
            this.darkMode()

        }
        else {
            this.lightMode()
        }
    }
}
const uiManager = new UImanager

searchInput.addEventListener("input", (e) => {
    tasskManager.searchTasks(e.target.value)
});

toggleBtn.addEventListener("click", () => UImanager.darkMode)
btnAdd.addEventListener("click", () => { tasskManager.addTask() });