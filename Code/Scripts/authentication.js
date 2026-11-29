/*
    Jahleel Roberts  - 2307549
    Toni-Ann Hepburn - 1901760
    Matthew Sullivan  - 2307072
    Nicholas Rose    - 2405383

    Mon @6pm
    Web Programming UE1
    November 26, 2026
    Group Assignment
*/

function make_token(){
    let characters = "abcdefghijklmnopqrstuvwxyz0123456789";
    let token = "";

    for(let i = 0; i < 20; i++){
        let random_number = Math.floor(Math.random() * characters.length);
        token = token + characters[random_number];
    }
    return token;
}

function get_session(){
    let session = sessionStorage.getItem("hmhs_session");

    if(session == null){
        return null;
    }
    return JSON.parse(session);
}

function get_current_user(){
    let session = get_session();

    if(session == null){
        return null;
    }
    return get_record("users", "id", session.user_id);
}

function get_dashboard(role){
    if(role == "admin"){
        return "admin.html";
    }
    if(role == "teacher"){
        return "teacher.html";
    }
    return "index.html";
}

function login(email, password){
    let users = get_table("users");
    email = email.trim().toLowerCase();

    for(let i = 0; i < users.length; i++){
        if(users[i].email == email && users[i].password == password){
            let session = {
                token: make_token(),
                user_id: users[i].id,
                role: users[i].role,
                name: users[i].name
            };

            sessionStorage.setItem("hmhs_session", JSON.stringify(session));
            return users[i];
        }
    }
    return null;
}

function logout(){
    sessionStorage.removeItem("hmhs_session");
    window.location.href = "login.html";
}

function check_page_access(){
    let main = document.querySelector("main");

    if(main == null){
        return;
    }

    let role_needed = "";

    if(main.id == "admin" || main.id == "admin_grades" || main.id == "admin_finance"){
        role_needed = "admin";
    }
    else if(main.id == "teacher"){
        role_needed = "teacher";
    }
    else{
        return;
    }

    let session = get_session();

    if(session == null){
        window.location.href = "login.html";
    }
    else if(session.role != role_needed){
        window.location.href = get_dashboard(session.role);
    }
}

function setup_login_form(){
    let form = document.getElementById("login");

    if(form == null){
        return;
    }

    let session = get_session();

    if(session != null){
        window.location.href = get_dashboard(session.role);
        return;
    }

    let email_input = document.getElementById("user_email");
    let password_input = document.getElementById("user_password");
    let message = document.getElementById("login_message");

    form.addEventListener("submit", function(event){
        event.preventDefault();

        let user = login(email_input.value, password_input.value);

        if(user == null){
            message.textContent = "Incorrect email or password.";
            message.className = "login_error";
            password_input.value = "";
        }
        else{
            window.location.href = get_dashboard(user.role);
        }
    });

    document.getElementById("reset_password").addEventListener("click", function(event){
        event.preventDefault();
        message.textContent = "Please contact the school office to reset your password.";
        message.className = "";
    });
}

function setup_nav_links(){
    let logout_links = document.querySelectorAll(".logout_link");

    for(let i = 0; i < logout_links.length; i++){
        logout_links[i].addEventListener("click", function(event){
            event.preventDefault();
            logout();
        });
    }

    let session = get_session();

    if(session != null){
        let login_links = document.querySelectorAll(".login_link");

        for(let i = 0; i < login_links.length; i++){
            login_links[i].textContent = "Dashboard";
            login_links[i].href = get_dashboard(session.role);
        }
    }
}

check_page_access();
setup_login_form();
setup_nav_links();