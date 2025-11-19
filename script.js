// ===============================
// API URL (Backend Endpoint)
// ===============================
const API_URL = "http://localhost:5000/api/students";

// Load student data as soon as page finishes loading
document.addEventListener("DOMContentLoaded", loadStudents);


// ======================================
// CREATE Operation (Add new student)
// ======================================

// When the form is submitted
document.getElementById("studentForm").addEventListener("submit", async (e) => {
  e.preventDefault();   // Prevent page reload

  // Get input values
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const className = document.getElementById("className").value;

  // Send data to backend (POST request)
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },  // We send JSON
    body: JSON.stringify({ name, age, className })     // Convert JS → JSON
  });

  loadStudents();         // Refresh list
  e.target.reset();       // Reset form fields
});


// ======================================
// READ Operation (Get all students)
// ======================================
async function loadStudents() {
  // Fetch list of students from backend (GET request)
  const res = await fetch(API_URL);
  const students = await res.json();  // Convert JSON → JavaScript array

  // Get the <ul> element where students will be shown
  const list = document.getElementById("studentList");
  list.innerHTML = "";  // Clear old list to avoid duplication

  // Loop through each student and display them
  students.forEach(student => {
    const li = document.createElement("li");  // Create list item

    // ----- Student info text -----
    const info = document.createElement("span");
    info.textContent = `${student.id}. ${student.name} - Age: ${student.age}, Class: ${student.class_name}`;

    // ----- Action buttons (edit + delete) -----
    const actions = document.createElement("div");
    actions.className = "actions";  // CSS class for styling

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";
    editBtn.onclick = () => showEditForm(student, li);  // Open edit mode

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";
    deleteBtn.onclick = () => deleteStudent(student.id);  // Call delete function

    // Add buttons inside actions div
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    // Add info + action buttons to the list item
    li.appendChild(info);
    li.appendChild(actions);

    // Add the student item to the list
    list.appendChild(li);
  });
}


// =================================================
// UPDATE Operation (Inline Editing UI + PUT request)
// =================================================
function showEditForm(student, li) {
  // Replace the li content with an editable form
  li.innerHTML = `
    <input type="text" id="editName" value="${student.name}">
    <input type="number" id="editAge" value="${student.age}">
    <input type="text" id="editClass" value="${student.class_name}">
    <button id="saveBtn">Save</button>
    <button id="cancelBtn">Cancel</button>
  `;

  // Save button → Send PUT request
  document.getElementById("saveBtn").onclick = async () => {
    const newName = document.getElementById("editName").value;
    const newAge = document.getElementById("editAge").value;
    const newClass = document.getElementById("editClass").value;

    await fetch(`${API_URL}/${student.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName, age: newAge, className: newClass })
    });

    loadStudents();  // Reload list after saving
  };

  // Cancel button → Return to normal view
  document.getElementById("cancelBtn").onclick = loadStudents;
}


// ======================================
// DELETE Operation
// ======================================
async function deleteStudent(id) {
  // Confirm delete
  if (confirm("Are you sure you want to delete this student?")) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"   // Send DELETE request
    });

    loadStudents();      // Refresh list after deleting
  }
}
