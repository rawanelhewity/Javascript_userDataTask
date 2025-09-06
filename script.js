var tableBody = document.getElementById("tdata");
if (!tableBody) {
  // Create a table and tbody if not present
  let table = document.createElement("table");
  table.id = "userTable";
  table.className = "table";
  tableBody = document.createElement("tbody");
  tableBody.id = "tdata";
  table.appendChild(tableBody);
  document.body.appendChild(table);
}

let userDetails = document.createElement("div");
userDetails.style.position = "fixed";
userDetails.style.width = "250px";
userDetails.style.height = "250px";
userDetails.style.top = "20px";
userDetails.style.right = "20px";
userDetails.style.background = "#777777ff";
userDetails.style.color = "#ffffffff";
userDetails.style.border = "1px solid #ccc";
userDetails.style.padding = "16px";
userDetails.style.zIndex = "1000";
userDetails.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
userDetails.style.display = "none";
document.body.appendChild(userDetails);
function showUser(data) {
  userDetails.innerHTML = `
        <h3>User Details</h3>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>User Name:</strong> ${data.username}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>phone:</strong> ${data.phone}</p>
      `;
  userDetails.style.display = "block";
}

function userData(data) {
  console.log(data);
  var tableRow = document.createElement("tr");
  var userId = document.createElement("td");
  userId.innerText = data.id;

  var userName = document.createElement("td");
  userName.innerText = data.name;

  var userAddress = document.createElement("td");
  userAddress.innerText = "city: " + data.address.city;

  var userCompany = document.createElement("td");
  let com_page = document.createElement("a");
  userCompany.append(com_page);
  com_page.href = "http://" + data.website;
  com_page.innerText = data.company.name;
  com_page.target = "_blank";

  var tdBtns = document.createElement("td");
  tdBtns.classList.add("p-2");

  // show button
  var btnShow = document.createElement("button");
  btnShow.innerText = "show";
  btnShow.classList.add("btn", "btn-warning", "m-2");
  btnShow.addEventListener("click", () => {
    if (
      userDetails.style.display === "block" &&
      userDetails.innerHTML.includes(data.name)
    ) {
      btnShow.innerText = "show";
      userDetails.style.display = "none";
    } else {
      btnShow.innerText = "hide";
      showUser(data);
    }
  });

  // delete button
  var btnDelte = document.createElement("button");
  btnDelte.innerText = "Delete";
  btnDelte.classList.add("btn", "btn-danger", "m-2");
  btnDelte.addEventListener("click", () => {
    tableRow.remove();
  });

  tdBtns.append(btnShow, btnDelte);
  tableRow.append(userId, userName, userAddress, userCompany, tdBtns);
  tableBody.append(tableRow);
}

async function getAllUsers() {
  try {
    var data = await fetch("https://jsonplaceholder.typicode.com/users?_limit"); //promise
    var usersData = await data.json();
    if (usersData && usersData.length > 0) {
      usersData.forEach((user) => {
        userData(user);
      });
    }
  } catch (error) {
    console.log(error);
  }
}
getAllUsers();
