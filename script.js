function welcome() {
    alert("Ku soo dhawoow ABC School Website!");
}

function register() {
    let name = document.getElementById("student").value;
    let msg = document.getElementById("msg");

    if (name === "") {
        msg.innerText = "Fadlan geli magaca ardayga!";
        msg.style.color = "red";
    } else {
        msg.innerText = "Mahadsanid " + name + ", waad isdiiwaan gelisay.";
        msg.style.color = "green";
    }
}