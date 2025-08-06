// Show the task input form
function openform() {
    document.querySelector('.main1').style.display = 'block';
}

// Hide the task input form
function closeForm() {
    document.querySelector('.main1').style.display = 'none';
}

// Wait until the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function () {
    // Close form on 'x' button click
    document.querySelector('.btn-a').addEventListener('click', closeForm);

    // Clear button functionality
    document.getElementById('clear').addEventListener('click', clearFormFields);
});

// Clear input fields
function clearFormFields() {
    document.getElementById('membername').value = '';
    document.getElementById('taskdescription').value = '';
    document.getElementById('priority').value = '';
    document.getElementById('date').value = '';
}

// Add task to table
function addtolist() {
    const name = document.getElementById("membername").value.trim();
    const task = document.getElementById("taskdescription").value.trim();
    const priority = document.getElementById("priority").value;
    const date = document.getElementById("date").value;
    console.log(name);
    console.log(task);
    console.log(priority);
    console.log(date);

    // Validation
    if (!name || !task || !priority || !date) {
        alert("Please fill out all fields.");
        return;
    }

    const table = document.getElementById("table");
    const row = table.insertRow(-1); // Add at the end

    row.insertCell(0).textContent = name;
    row.insertCell(1).textContent = task;
    row.insertCell(2).textContent = priority;
    row.insertCell(3).textContent = date;

    const actionCell = row.insertCell(4);
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.style.backgroundColor = "red";
    deleteBtn.style.color = "white";
    deleteBtn.style.border = "none";
    deleteBtn.style.padding = "5px 10px";
    deleteBtn.style.cursor = "pointer";

    deleteBtn.onclick = function () {
        row.remove();
    };

    actionCell.appendChild(deleteBtn);

    clearFormFields();
    closeForm();
}