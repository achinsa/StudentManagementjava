const API = "http://localhost:8082/Students";

function deleteStudent() {
    if (!confirm("Are you sure you want to delete this Student?")) return;

    fetch(`${API}/${id.value}`, { method: "DELETE" })
        .then(() => {
            status.textContent = "Student deleted successfully";
            status.className = "status success";
            id.value = "";
        })
        .catch(() => {
            status.textContent = "Delete failed";
            status.className = "status error";
        });
}
