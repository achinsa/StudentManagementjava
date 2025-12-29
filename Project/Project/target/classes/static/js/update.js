const API = "http://localhost:8082/Students";

function updateStudent() {
    fetch(`${API}/${id.value}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: document.getElementById("name").value,
            course: document.getElementById("course").value
        })
    })
    .then(() => {
        status.textContent = "Student updated successfully";
        status.className = "status success";
    })
    .catch(() => {
        status.textContent = "Update failed";
        status.className = "status error";
    });
}
