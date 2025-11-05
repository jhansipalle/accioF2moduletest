const form = document.getElementById("employeeForm");
const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const message = document.getElementById("message");
const employeeCount = document.getElementById("employeeCount");
const employeeList = document.getElementById("employeeList");

let employees = [];

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const age = ageInput.value.trim();

  if (name === "" || profession === "" || age === "") {
    showMessage("Error : Please Make sure All the fields are filled before adding an employee !", "error");
    return;
  }

  const newEmployee = {
    id: employees.length + 1,
    name,
    profession,
    age,
  };

  employees.push(newEmployee);
  showMessage("Success : Employee Added!", "success");
  renderEmployees();
  form.reset();
});

function renderEmployees() {
  employeeList.innerHTML = "";

  if (employees.length === 0) {
    employeeCount.textContent = "You have 0 Employees.";
    return;
  }

  employeeCount.textContent = `You have ${employees.length} Employee${employees.length > 1 ? "s" : ""}.`;

  employees.forEach((emp) => {
    const empCard = document.createElement("div");
    empCard.classList.add("employee-card");
    empCard.innerHTML = `
      <p>${emp.id}. &nbsp; Name : ${emp.name} &nbsp; Profession : ${emp.profession} &nbsp; Age : ${emp.age}</p>
      <button class="delete-btn">Delete User</button>
    `;

    empCard.querySelector(".delete-btn").addEventListener("click", () => {
      employees = employees.filter((e) => e.id !== emp.id);
      renderEmployees();
    });

    employeeList.appendChild(empCard);
  });
}

function showMessage(text, type) {
  message.textContent = text;
  message.style.color = type === "error" ? "red" : "limegreen";

  setTimeout(() => {
    message.textContent = "";
  }, 3000);
}
