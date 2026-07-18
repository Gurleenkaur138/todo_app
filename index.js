// todo task

document.querySelector("form").addEventListener("submit", getTodo);

function getTodo(e) {
  e.preventDefault();
  let taskName = document.querySelector("#task").value;
  let taskPriority = document.querySelector("#priority").value;

  console.log(taskName, taskPriority);

  let taskObj = { taskName, taskPriority };
  displayTable(taskObj);
}

function displayTable(taskObj) {
  let row = document.createElement("tr");

  let td1 = document.createElement("td");
  td1.innerText = taskObj.taskName;

  let td2 = document.createElement("td");
  td2.innerText = taskObj.taskPriority;

  let td3 = document.createElement("td");
  td3.innerText = "Add to Fav";
  row.append(td1, td2, td3);

  document.querySelector("tbody").append(row);
}

{
  /* <tr---row>
  <td>1</td> ---> td1-->taskname
  <td>2</td>   ---> taskprio
  <td>3</td>   --> add to fav
  </tr> */
}