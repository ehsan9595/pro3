const userId = document.getElementById("userId");
const name = document.getElementById("name");
const email = document.getElementById("email");
const btn = document.getElementById("btn");
const message = document.getElementById("message");

btn.addEventListener("click", updateUser);

async function updateUser() {

    let id = userId.value;
    let userName = name.value;
    let userEmail = email.value;

    message.textContent = "Loading...";

    let response = await fetch("https://jsonplaceholder.typicode.com/users/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: userName,
            email: userEmail
        })
    });

    let data = await response.json();

    console.log(data);

    if (response.ok) {
        message.textContent = "با موفقیت انجام شد";
    } else {
        message.textContent = "با خطا مواجه شد";
    }
}