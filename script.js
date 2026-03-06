
const itemInput = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const itemList = document.getElementById("itemList");
const clearAllBtn = document.getElementById("clearAllBtn");
const itemCounter = document.getElementById("itemCounter");

function updateCounter() {
  const itemCount = itemList.children.length;
  itemCounter.textContent = `Total items: ${itemCount}`;
}

function addItem() {
  const itemText = itemInput.value.trim();

  if (itemText === "") {
    alert("Item cannot be empty");
    return;
  }

  const li = document.createElement("li");
  li.textContent = itemText;

  const deleteBtn = document.createElement("span");
  deleteBtn.innerHTML = "&times;";
  deleteBtn.style.marginLeft = "10px";
  deleteBtn.style.cursor = "pointer";
  deleteBtn.style.color = "#f56565";
  deleteBtn.style.fontWeight = "bold";
  deleteBtn.style.fontSize = "1.2rem";

  deleteBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    li.remove();
    updateCounter();
  });

  li.appendChild(deleteBtn);

  itemList.appendChild(li);

  itemInput.value = "";

  updateCounter();
}

addBtn.addEventListener("click", addItem);

itemInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addItem();
  }
});

itemList.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.remove();
    updateCounter();
  }
});

itemList.addEventListener("dblclick", function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("completed");
  }
});

clearAllBtn.addEventListener("click", function () {
  if (itemList.children.length > 0) {
    const confirmClear = confirm("Are you sure you want to clear all items?");
    if (confirmClear) {
      itemList.innerHTML = "";
      updateCounter();
    }
  } else {
    alert("List is already empty!");
  }
});

updateCounter();

function addSampleItems() {
  const samples = [
    "Buy groceries",
    "Finish homework",
    "Call mom",
    "Go for a walk",
  ];
  samples.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;

    const deleteBtn = document.createElement("span");
    deleteBtn.innerHTML = "&times;";
    deleteBtn.style.marginLeft = "10px";
    deleteBtn.style.cursor = "pointer";
    deleteBtn.style.color = "#f56565";
    deleteBtn.style.fontWeight = "bold";
    deleteBtn.style.fontSize = "1.2rem";

    deleteBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      li.remove();
      updateCounter();
    });

    li.appendChild(deleteBtn);
    itemList.appendChild(li);
  });
  updateCounter();
}
