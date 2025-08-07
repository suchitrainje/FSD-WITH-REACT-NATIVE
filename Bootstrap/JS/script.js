function Table() {
    let table = document.createElement('table');
    let tbody = document.createElement('tbody');

    for (let i = 0; i < 4; i++) {
        let row = document.createElement('tr');

        for (let j = 0; j < 3; j++) {
            let column = document.createElement('td');
            row.appendChild(column);
        }

        tbody.appendChild(row);
    }

    table.appendChild(tbody);
    document.body.appendChild(table);
}