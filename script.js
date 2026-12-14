const tuteTable = document.querySelector('table');
tuteTable.addEventListener('click', editData);
tuteTable.addEventListener('blur', saveData);



let addBtn = document.getElementById('add-btn');
addBtn.addEventListener('click', () => {
     let newRow = tuteTable.insertRow(-1);
     let cells = [];
     for (let i = 0; i < 5; i++) {
          cells[i] = newRow.insertCell(i);
          // cells[i].textContent = '-';
     }
     cells[0].textContent = '(Name)';
     cells[0].focus();
});

function loadData(){
     let tuteData = JSON.parse(localStorage.getItem("tute-data"));
     if (tuteData) tuteTable.innerHTML = tuteData;
}

loadData();

function editData() {
     tuteTable.contentEditable = true;
     tuteTable.focus();
}

function saveData(){
     const emptyRows = Array.from(tuteTable.rows).filter(row => row.cells[0].textContent.trim() === '' || row.cells[0].textContent.trim() === '(Name)');
     emptyRows.forEach(row => row.remove());
     let tuteData = tuteTable.innerHTML;
     localStorage.setItem("tute-data", JSON.stringify(tuteData));
     tuteTable.contentEditable = false;
}

