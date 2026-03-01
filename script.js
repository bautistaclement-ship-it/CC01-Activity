
function register() {

    var username = document.getElementById("newUsername").value;
    var password = document.getElementById("newPassword").value;

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    document.getElementById("message").innerHTML = "Magaling kang Bata ka!";
}

function login() {

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    var storedUser = localStorage.getItem("username");
    var storedPass = localStorage.getItem("password");

    if(username == storedUser && password == storedPass){

        window.location.href = "dashboard.html";

    } else {

        document.getElementById("message").innerHTML = "Ulilyanin ka na!";

    }
}

function logout(){
    alert("Balik Po Kayo!");
    window.location.href = "index.html";
}