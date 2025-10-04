let btnChangeMode = document.getElementById("btnChangeMode");
let body = document.getElementById("body");
let container = document.getElementsByClassName("container");

btnChangeMode.addEventListener("click",
    function(){
        if(body.classList.contains("light-mode-on")){
            body.classList.remove("light-mode-on");
            body.classList.add("dark-mode-on");

            btnChangeMode.innerText = "Light Mode";
        }
        else{
            body.classList.remove("dark-mode-on");
            body.classList.add("light-mode-on");

            btnChangeMode.innerText = "Dark Mode";
        }
    }
)