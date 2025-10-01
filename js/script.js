const menu = document.getElementById("menu");
const action_ul = document.getElementById("action");

menu.addEventListener("click", () => {
    handleMenu();
})

function handleMenu() {
    menu.classList.toggle("is-active");
    action_ul.classList.toggle("is-active");
}