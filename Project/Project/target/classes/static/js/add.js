const API = "http://localhost:8082/Students";

function addStudent() {
    fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: document.getElementById("name").value,
            course: document.getElementById("course").value
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Saved:", data);

        const status = document.getElementById("status");
        status.textContent = "Student added successfully";
        status.className = "status success";

        document.getElementById("name").value = "";
        document.getElementById("course").value = "";
    })
    .catch(err => {
        console.error(err);
        const status = document.getElementById("status");
        status.textContent = "Failed to add student";
        status.className = "status error";
    });
}
