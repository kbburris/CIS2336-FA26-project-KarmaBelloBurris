// Room booking page: room list, form checks, and sending the reservation to the server.
 
const rooms = [
  { id: "study-101", name: "Study Room 101", capacity: 6,
    image: "https://picsum.photos/seed/uhsl-study/900/560", alt: "Small study room with a table and whiteboard",
    description: "Quiet room for small study groups." },
  { id: "collab-lab", name: "Collaboration Lab", capacity: 12,
    image: "https://picsum.photos/seed/uhsl-collab/900/560", alt: "Open collaboration space with movable tables",
    description: "Movable furniture for group projects." },
  { id: "tech-workshop", name: "Tech Workshop Room", capacity: 20,
    image: "https://picsum.photos/seed/uhsl-tech/900/560", alt: "Workshop room with rows of computers",
    description: "Built for coding workshops and training sessions." },
  { id: "conference-200", name: "Conference Room 200", capacity: 16,
    image: "https://picsum.photos/seed/uhsl-conf/900/560", alt: "Conference room with a long table",
    description: "Meetings, interviews and organization officer boards." },
  { id: "event-hall", name: "Multipurpose Event Hall", capacity: 80,
    image: "https://picsum.photos/seed/uhsl-hall/900/560", alt: "Large event hall set up for a career fair",
    description: "Career fairs, socials and guest speakers." }
];
 
function findRoom(id) {
  return rooms.find(function (room) {
    return room.id === id;
  });
}
 
function showError(fieldId, message) {
  document.getElementById(fieldId + "-error").textContent = message;
  document.getElementById(fieldId).classList.add("invalid");
}
 
function clearErrors() {
  const messages = document.querySelectorAll(".error");
  for (let m of messages) {
    m.textContent = "";
  }
  const fields = document.querySelectorAll(".invalid");
  for (let f of fields) {
    f.classList.remove("invalid");
  }
}
 
function showStatus(kind, text) {
  const status = document.getElementById("form-status");
  status.textContent = text;
  status.className = "status status-" + kind;
}
 
// Check every field. Returns true when everything is correct.
function checkForm() {
  clearErrors();
  let ok = true;
 
  const name = document.getElementById("fullName").value;
  const email = document.getElementById("email").value;
  const studentId = document.getElementById("studentId").value;
  const roomId = document.getElementById("room").value;
  const date = document.getElementById("date").value;
  const slot = document.getElementById("slot").value;
  const attendees = parseInt(document.getElementById("attendees").value, 10);
 
  if (!/^[A-Za-z][A-Za-z .'-]+$/.test(name)) {
    showError("fullName", "Enter your full name (letters only).");
    ok = false;
  }
  if (!/^[A-Za-z0-9._-]+@(cougarnet\.)?uh\.edu$/.test(email)) {
    showError("email", "Use your UH email (name@cougarnet.uh.edu).");
    ok = false;
  }
  if (!/^\d{7}$/.test(studentId)) {
    showError("studentId", "UH ID must be exactly 7 digits.");
    ok = false;
  }
  if (roomId === "") {
    showError("room", "Choose a room.");
    ok = false;
  }
  if (date === "") {
    showError("date", "Choose a date.");
    ok = false;
  }
  if (slot === "") {
    showError("slot", "Choose a time.");
    ok = false;
  }
 
  const room = findRoom(roomId);
  if (isNaN(attendees) || attendees < 1) {
    showError("attendees", "Enter a number of 1 or more.");
    ok = false;
  } else if (room !== undefined && attendees > room.capacity) {
    showError("attendees", room.name + " holds up to " + room.capacity + " people.");
    ok = false;
  }
 
  if (!document.getElementById("agree").checked) {
    showError("agree", "You must agree to the room policies.");
    ok = false;
  }
 
  return ok;
}
 
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("booking-form");
  const select = document.getElementById("room");
 
  // one list option and one picture card for each room
  for (let room of rooms) {
    const option = document.createElement("option");
    option.value = room.id;
    option.textContent = room.name + " (up to " + room.capacity + " people)";
    select.appendChild(option);
 
    const card = document.createElement("article");
    card.className = "room-card";
 
    const title = document.createElement("h3");
    title.textContent = room.name;
 
    const picture = document.createElement("img");
    picture.src = room.image;
    picture.alt = room.alt;
 
    const description = document.createElement("p");
    description.textContent = room.description;
 
    const capacity = document.createElement("p");
    capacity.innerHTML = "<strong>Capacity:</strong> " + room.capacity + " people";
 
    card.appendChild(title);
    card.appendChild(picture);
    card.appendChild(description);
    card.appendChild(capacity);
    document.getElementById("room-list").appendChild(card);
  }
 
  form.addEventListener("submit", async function (e) {
    e.preventDefault();
 
    if (!checkForm()) {
      showStatus("fail", "Please fix the problems below and try again.");
      return;
    }
 
    const reservation = {
      fullName: document.getElementById("fullName").value,
      email: document.getElementById("email").value,
      studentId: document.getElementById("studentId").value,
      room: document.getElementById("room").value,
      date: document.getElementById("date").value,
      slot: document.getElementById("slot").value,
      attendees: parseInt(document.getElementById("attendees").value, 10)
    };
 
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reservation)
      });
      const result = await response.json();
 
      if (response.status === 201) {
        form.reset();
        showStatus("success", "Reservation confirmed: " + findRoom(reservation.room).name + " on " +
          reservation.date + ", " + reservation.slot + ".");
      } else if (response.status === 409) {
        showError("slot", result.message);
        showStatus("fail", result.message);
      } else {
        showStatus("fail", result.message);
      }
    } catch (err) {
      showStatus("fail", "Could not reach the server. Start it with npm start and open http://localhost:3000.");
    }
  });
 
  form.addEventListener("reset", function () {
    clearErrors();
    document.getElementById("form-status").className = "status";
  });
});
 