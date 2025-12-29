const API = "http://localhost:8082/Students";

fetch(API)
    .then(res => res.json())
    .then(data => {
        const tbody = document.getElementById("tableBody");
        tbody.innerHTML = ""; // clear old rows

        data.forEach(student => {
            tbody.innerHTML += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.course}</td>
                </tr>`;
        });
    })
    .catch(err => console.error(err));
