fetch('http://localhost:3000/users')
    .then(response => response.json())
    .then(data => {
        const tableBody = document.getElementById('user-body');
        tableBody.innerHTML = ''; // Clear existing rows
        
        data.forEach(user => {
            const row = `<tr>
                            <td>${user.name}</td>
                            <td>${user.email}</td>
                         </tr>`;
            tableBody.innerHTML += row;
        });
    })
    .catch(error => console.error('Error fetching data:', error));