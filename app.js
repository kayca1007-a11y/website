function displayTodaysDate(elementId = "current-date") {
  const target = document.getElementById(elementId);
  if (!target) return;

  const today = new Date();
  const formattedDate = today
    .toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    })
    .toUpperCase();

  target.textContent = formattedDate;
}

displayTodaysDate();
