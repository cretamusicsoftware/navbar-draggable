// Get HTML elements
const nav = document.querySelector("nav"), // Select the <nav> element
  toggleBtn = nav.querySelector(".toggle-btn"); // Select the toggle button inside nav

// Toggle "open" class on nav when toggle button is clicked
toggleBtn.addEventListener("click", () => {
  nav.classList.toggle("open"); // Expand or collapse the navigation menu
});

// Function to handle dragging of the nav
function onDrag({ movementY }) {
  // movementY provides the vertical movement of the mouse

  const navStyle = window.getComputedStyle(nav), // Get all CSS styles of nav
    navTop = parseInt(navStyle.top), // Get current 'top' value and convert to number
    navHeight = parseInt(navStyle.height), // Get nav height and convert to number
    windHeight = window.innerHeight; // Get viewport height

  // Update nav top position while dragging
  nav.style.top = navTop > 0 ? `${navTop + movementY}px` : "1px";

  // Prevent nav from going below the bottom of the window
  if (navTop > windHeight - navHeight) {
    nav.style.top = `${windHeight - navHeight}px`;
  }
}

// Start dragging when mouse button is pressed down on nav
nav.addEventListener("mousedown", () => {
  nav.addEventListener("mousemove", onDrag); // Listen to mouse movement
});

// Stop dragging when mouse button is released or leaves nav
nav.addEventListener("mouseup", () => {
  nav.removeEventListener("mousemove", onDrag); // Remove movement listener
});
nav.addEventListener("mouseleave", () => {
  nav.removeEventListener("mousemove", onDrag); // Remove movement listener if cursor leaves nav
});
