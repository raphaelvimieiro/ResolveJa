const sidebarMobile = document.querySelector("#sidebar-mobile");
const sidebar = document.querySelector("#sidebar");
const zona = 30;
 
document.addEventListener("mousemove", function (e) {
    if (e.clientX >= window.innerWidth - zona) {
        sidebar.classList.add("active");
    }
    else {
        if (!sidebar.matches(":hover")) {
            sidebar.classList.remove("active");
        }
    }
});
 
sidebarMobile.addEventListener("click", function (e) {
    e.stopPropagation();
    sidebar.classList.toggle("active-mobile");
});
 
document.addEventListener("click", function (e) {
    if (sidebar.classList.contains("active-mobile") && !sidebar.contains(e.target) && !sidebarMobile.contains(e.target)) {
        sidebar.classList.remove("active-mobile");
    }
});