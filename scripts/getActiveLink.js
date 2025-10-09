const currentPage = window.location.pathname;

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
	if (link.pathname === currentPage) {
		link.classList.add("active");
	}
});

console.log("Script getActiveLink executado!");
