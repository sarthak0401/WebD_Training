const mainArr = [];

function cleanUp() {
  document.getElementById("usrname").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("email").value = "";
  document.getElementById("date").value = new Date();
}

function delRow(x) {
  const table = document.getElementById("tabl");

  if(table.rows.length==1) x = 0;

  table.deleteRow(x);
  let index = 0;

  for (let i = 0; i < mainArr.length; i++) {
    const elem = mainArr[i];
    const len = elem.length;
    if (mainArr[i][len - 1] == x) {
      index = i;
      break;
    }
  }
  mainArr.splice(index, 1);

  console.log(mainArr);
}

function updateRow(x) {
  var rows = document.getElementById("tabl").getElementsByTagName("tr");

  // console.log(rows);

  if (rows.length == 1) {
    x = 0;
  }
  document.getElementById("usrname").value = rows[x].cells[0].innerHTML;
  document.getElementById("phone").value = rows[x].cells[1].innerHTML;
  document.getElementById("email").value = rows[x].cells[2].innerHTML;

  delRow(x);
}

// Validating email
function checkvalidemail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

// Validating name
function checkValidName(name) {
  const namePattern = /^[a-zA-Z\s-]+$/;
  return namePattern.test(name);
}

// Validating phone
function checkValidPhone(phone) {
  const regex = /^\d{10}$/;
  return regex.test(phone);
}

function createRow(row, indx) {
  console.log(mainArr);

  let cell1 = row.insertCell(0);
  let cell2 = row.insertCell(1);
  let cell3 = row.insertCell(2);
  let cell4 = row.insertCell(3);
  let cell5 = row.insertCell(4);
  let cell6 = row.insertCell(5);

  cell1.innerHTML = mainArr[mainArr.length - 1][0];
  cell2.innerHTML = mainArr[mainArr.length - 1][1];
  cell3.innerHTML = mainArr[mainArr.length - 1][2];
  cell4.innerHTML = mainArr[mainArr.length - 1][3];
  cell5.innerHTML = `<button onclick="updateRow(${indx})" class="btn-grad-edit"> Edit </button>`;
  cell6.innerHTML = `<button onclick="delRow(${indx})" class="btn-grad-del"> Delete </button>`;
}

function createTable() {
  const inputArr = [];
  const name = document.getElementById("usrname");
  const phone = document.getElementById("phone");
  const email = document.getElementById("email");
  const dt = document.getElementById("date");

  let flag = 1;

  // Checking email
  if (email.value == "") {
    iziToast.warning({
      message: "Please enter the email!",
    });
    flag = 0;
  } else if (!checkvalidemail(email.value)) {
    //When the email is not valid
    iziToast.error({
      title: "Error",
      message: "Please enter a valid email id",
    });
    flag = 0;
  }

  // Checking phone number
  if (phone.value == "") {
    iziToast.warning({
      message: "Please enter the phone number!",
    });
    flag = 0;
  } else if (!checkValidPhone(phone.value)) {
    iziToast.error({
      title: "Error",
      message: "Please enter a valid phone number",
    });
    flag = 0;
  }

  // Checking Name
  if (name.value == "") {
    iziToast.warning({
      message: "Please enter the Name!",
    });
    flag = 0;
  } else if (!checkValidName(name.value)) {
    iziToast.error({
      title: "Error",
      message: "Please enter a valid Name",
    });
    flag = 0;
  }

  // checking if date is empty
  if (dt.value == "") {
    iziToast.error({
      message: "Please enter the date!",
    });
    flag = 0;
  }


  if (flag != 0) {
    inputArr.push(name.value, phone.value, email.value, dt.value);

    const table = document.getElementById("tabl");
    let row = table.insertRow(table.rows.length);

    inputArr.push(row.rowIndex);
    mainArr.push(inputArr);

    createRow(row, row.rowIndex);
    cleanUp();
  }
}
