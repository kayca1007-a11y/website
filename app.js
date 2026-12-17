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

function getGreeting(elementId = "greeting") {
   const target = document.getElementById(elementId);
   const date = new Date()
   const hour = date.getHours()
  var greeting = " "
  
    if (hour < 12) greeting = "Good morning, Kaylee"
    if (hour < 17) greeting = "Good afternoon, Kaylee"
    greeting = "Good evening, Kaylee"

  target.textContent = greeting;
}

getGreeting();

displayTodaysDate();
