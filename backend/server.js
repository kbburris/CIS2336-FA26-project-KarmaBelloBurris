// Node.js server for the UH Sugar Land Student Center.
// It sends the website files and accepts room reservations.
// Start with:  npm start   then open http://localhost:3000

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const frontendDir = path.join(__dirname, "..", "frontend");
const bookingsFile = path.join(__dirname, "bookings.json");

// All reservations are kept in this list and saved in bookings.json
let bookings = [];
if (fs.existsSync(bookingsFile)) {
  bookings = JSON.parse(fs.readFileSync(bookingsFile, "utf8"));
}

const fileTypes = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript"
};

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer(function (req, res) {

  // POST /api/bookings : make a reservation
  if (req.method === "POST" && req.url === "/api/bookings") {
    let body = "";
    req.on("data", function (chunk) {
      body += chunk;
    });

    req.on("end", function () {
      let data;
      try {
        data = JSON.parse(body);
      } catch (err) {
        sendJson(res, 400, { message: "Send the reservation as JSON." });
        return;
      }

      // check that nothing is missing
      if (!data.fullName || !data.email || !data.studentId || !data.room || !data.date || !data.slot) {
        sendJson(res, 400, { message: "Please fill in every field." });
        return;
      }

      // check that the room is free at that time
      const taken = bookings.find(function (b) {
        return b.room === data.room && b.date === data.date && b.slot === data.slot;
      });
      if (taken !== undefined) {
        sendJson(res, 409, { message: "That room is already booked at that time. Please choose another time or room." });
        return;
      }

      // save the reservation
      bookings.push(data);
      fs.writeFileSync(bookingsFile, JSON.stringify(bookings, null, 2));
      sendJson(res, 201, { message: "Reservation saved." });
    });

  // everything else: send a file from the frontend folder
  } else {
    let fileName = req.url;
    if (fileName === "/") {
      fileName = "/index.html";
    }

    fs.readFile(path.join(frontendDir, fileName), function (err, content) {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Not Found");
      } else {
        const type = fileTypes[path.extname(fileName)] || "text/plain";
        res.writeHead(200, { "Content-Type": type });
        res.end(content);
      }
    });
  }
});

server.listen(PORT, function () {
  console.log("Server running at http://localhost:" + PORT);
});
