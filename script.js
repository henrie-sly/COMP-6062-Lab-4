// Get reference to select element
const select = document.getElementById("courseSelect");

// Get reference to hidden checkbox container
const extraOption = document.getElementById("extraOption");

// Add event listener for change
select.addEventListener("change", function() {

    if (select.value === "other") {
        extraOption.style.display = "block";
    } else {
        extraOption.style.display = "none";
    }

});


// Get reference to text input
const input = document.getElementById("nameInput");

// Add keydown event
input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        alert("Enter key was pressed!");
    }

});
