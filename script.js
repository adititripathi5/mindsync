function setMood(mood) {
  let text = "";

  if (mood === "happy") {
    text = "Keep shining! Maybe help a friend today 😊";
  } else if (mood === "okay") {
    text = "Take a short break and breathe 🌿";
  } else {
    text = "It's okay to feel sad. Talk to someone 💛";
  }

  document.getElementById("suggestion").innerText = text;
}

function addTask() {
  let task = document.getElementById("task").value;

  if (task === "") return;

  let li = document.createElement("li");
  li.innerText = task;

  document.getElementById("list").appendChild(li);

  document.getElementById("task").value = "";
}