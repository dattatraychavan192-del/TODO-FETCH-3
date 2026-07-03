let baseUrl = "https://jsonplaceholder.typicode.com";

const cl = console.log;

const todoForm = document.getElementById("todoForm");
const title = document.getElementById("title");
const userId = document.getElementById("userId");
const completed = document.getElementById("completed");
const addButton = document.getElementById("addButton");
const updateButton = document.getElementById("updateButton");
const todoContainer = document.getElementById("todoContainer");

let postArr = [];

function snackbar(msg, icon) {
  Swal.fire({
    title: msg,
    icon: icon,
    timer: 2000,
  });
}

function getStatus(status) {
  if (status === true || status === "true") {
    return `<span class="badge bg-success">Completed</span>`;
  } else {
    return `<span class="badge bg-warning text-dark">Pending</span>`;
  }
}

function tooltip() {
  $(function () {
    $('[data-toggle="tooltip"]').tooltip();
  });
}

let postUrl = `${baseUrl}/todos`;

const spinner = document.getElementById("spinner");

function fetchTodods() {
  spinner.classList.remove("d-none");

  fetch(postUrl, {
    method: "GET",
    body: null,
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then((res) => {
      return res.json();
    })
    .then((data) => {
      // postArr.unshift(data);
      creatCard(data);
    })
    .catch((err) => {
      snackbar("something went wrong", "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}
fetchTodods();

function creatCard(arr) {
  let result = "";
  arr.forEach((ele) => {
    result += `
    <div class="col-md-3 mt-4"  id=${ele.id}>
          <div class="card">
            <div class="card-header"  data-toggle="tooltip" data-placement="top" title="${ele.title}"><h2>${ele.title}</h2></div>
            <div class="card-body">
              <p>${ele.completed}</p>
              <h6>${ele.userId}</h6>
            </div>
            <div class="card-footer d-flex justify-content-between">
              <button type="button" class="btn bg-light border-primary" onclick="onEdit(this)">
              <i class="fa-solid fa-2x text-info fa-pen-to-square"></i>
             </button>

              <button type="button" class="btn bg-light border-danger" onclick="onDelete(this)">
              <i class="fa-solid fa-2x text-danger fa-trash"></i>
              </button>
          </div>
          </div>
        </div>`;
  });

  todoContainer.innerHTML = result;
}

function onSubmit(eve) {
  eve.preventDefault();

  spinner.classList.remove("d-none");

  let newObj = {
    title: title.value,
    userId: userId.value,
    completed: completed.value,
  };

  fetch(postUrl, {
    method: "POST",
    body: JSON.stringify(newObj),
    headers: {
      "content-type": "application/json",
    },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new Error("something went wrong");
      }
    })
    .then((data) => {
      newObj.id = data.id;
      creatSingleCard(newObj);
      tooltip();
    })
    .catch((err) => {
      snackbar("something went wrong", "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

function creatSingleCard(newObj) {
  let div = document.createElement("div");

  div.className = "col-md-3 mt-4";
  div.id = newObj.id;
  div.innerHTML = `
          <div class="card">
          <div class="card-header"  data-toggle="tooltip" data-placement="top" title="${newObj.title}"><h2>${newObj.title}</h2></div>
          <div class="card-body">
            <p>${newObj.completed}</p>
            <h6>${newObj.userId}</h6>
          </div>
          <div class="card-footer d-flex justify-content-between">
            <button type="button" class="btn bg-light border-primary" onclick="onEdit(this)">
            <i class="fa-solid fa-2x text-info fa-pen-to-square"></i>
          </button>

            <button type="button" class="btn bg-light border-danger" onclick="onDelete(this)">
            <i class="fa-solid fa-2x text-danger fa-trash"></i>
            </button>
        </div>
        </div>
  `;
  todoContainer.prepend(div);
  snackbar(`Todo Add with ID ${newObj.id} successfully`, "success");
}

function onEdit(ele) {
  spinner.classList.remove("d-none");

  let editId = ele.closest(".col-md-3").id;

  localStorage.setItem("editId", editId);

  let editUrl = `${postUrl}/${editId}`;

  fetch(editUrl, {
    methid: "GET",
    headers: {
      "content-type": "application/json",
    },
    body: null,
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new Error("error");
      }
    })
    .then((data) => {
      title.value = data.title;
      userId.value = data.userId;
      completed.value = data.completed;

      addButton.classList.add("d-none");
      updateButton.classList.remove("d-none");

      todoForm.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    })
    .catch((err) => {
      snackbar("something went wrong", "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

function updateCard() {
  let updateObj = {
    title: title.value,
    userId: userId.value,
    completed: completed.value,
  };

  let updateId = localStorage.getItem("editId");
  let updateUrl = `${postUrl}/${updateId}`;

  fetch(updateUrl, {
    method: "PATCH",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(updateObj),
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new Error("data not fetch");
      }
    })
    .then((data) => {
      updateObj.id = data.id;
      updateOnUI(updateObj);
      tooltip();
    })
    .catch((err) => {
      snackbar(err, "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

function updateOnUI(updateObj) {
  let updateId = localStorage.getItem("editId");

  let div = document.getElementById(updateId);

  div.innerHTML = `
  <div class="card">
  <div class="card-header"  data-toggle="tooltip" data-placement="top" title="${updateObj.title}"><h2>${updateObj.title}</h2></div>
  <div class="card-body">
    <p>${updateObj.completed}</p>
    <h6>${updateObj.userId}</h6>
  </div>
  <div class="card-footer d-flex justify-content-between">
    <button type="button" class="btn bg-light border-primary" onclick="onEdit(this)">
    <i class="fa-solid fa-2x text-info fa-pen-to-square"></i>
  </button>

    <button type="button" class="btn bg-light border-danger" onclick="onDelete(this)">
    <i class="fa-solid fa-2x text-danger fa-trash"></i>
    </button>
</div>
</div>
  `;
  addButton.classList.remove("d-none");
  updateButton.classList.add("d-none");

  div.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
  snackbar(`Todo Update with ID ${updateObj.id} successfully`, "success");
}

function onDelete(ele) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      spinner.classList.remove("d-none");

      let deleteId = ele.closest(".col-md-3").id;

      let deleteUrl = `${postUrl}/${deleteId}`;

      fetch(postUrl, {
        method: "DELETE",
        headers: {
          "content-type": "application/json",
        },
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          document.getElementById(deleteId).remove();
          snackbar(`Todo delete with ID ${deleteId} successfully`, "success");
        })
        .catch((err) => {
          snackbar(err, "error");
        })
        .finally(() => {
          spinner.classList.add("d-none");
        });
    } else {
      spinner.classList.add("d-none");
    }
  });
}
todoForm.addEventListener("submit", onSubmit);

updateButton.addEventListener("click", updateCard);
