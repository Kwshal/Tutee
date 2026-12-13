const tuteTable = document.querySelector('table');

tuteTable.addEventListener('click', editData);
tuteTable.addEventListener('blur', saveData);

function loadData(){
     let tuteData = JSON.parse(localStorage.getItem("tute-data"));
     tuteData && tuteTable.innerHTML = tuteData;
     //console.log(tuteData);
}
loadData();

function editData() {
     tuteTable.contentEditable = true;
     tuteTable.focus();
}

function saveData(){
     let tuteData = tuteTable.innerHTML;
     localStorage.setItem("tute-data", JSON.stringify(tuteData));
     tuteTable.contentEditable = false;
}

