document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("planner-form");
  const taskList = document.getElementById("task-list");

  // Only run planner logic on planner page.
  if (!form || !taskList) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const subjectInput = document.getElementById("subject");
    const durationInput = document.getElementById("duration");
    const priorityInput = document.getElementById("priority");

    const subject = subjectInput.value.trim();
    const duration = durationInput.value.trim();
    const priority = priorityInput.value;

    if (!subject || !duration) {
      return;
    }

    const item = document.createElement("li");
    item.className = "task-item";

    const taskText = document.createElement("span");
    const taskSubject = document.createElement("strong");
    taskSubject.textContent = subject;
    taskText.appendChild(taskSubject);
    taskText.append(` - ${duration}`);

    const priorityTag = document.createElement("span");
    priorityTag.className = `tag ${priority.toLowerCase()}`;
    priorityTag.textContent = priority;

    item.appendChild(taskText);
    item.appendChild(priorityTag);
    taskList.appendChild(item);

    form.reset();
    subjectInput.focus();
  });
});
