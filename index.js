const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });

  res.end(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Student Dashboard</title>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f1f5f9;
  color: #1e293b;
}

header {
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  color: white;
  padding: 30px;
  text-align: center;
}

.container {
  max-width: 1000px;
  margin: 30px auto;
  padding: 20px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.card {
  background: white;
  padding: 25px;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

.card h2 {
  color: #2563eb;
}

button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background: #1d4ed8;
}

.section {
  background: white;
  margin-top: 25px;
  padding: 25px;
  border-radius: 15px;
}

input {
  padding: 12px;
  width: 70%;
  max-width: 350px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}

#message {
  color: #16a34a;
  font-weight: bold;
}

footer {
  text-align: center;
  padding: 20px;
  color: #64748b;
}
</style>
</head>

<body>

<header>
  <h1>🎓 Student Dashboard</h1>
  <p>Welcome to your learning portal</p>
</header>

<div class="container">

  <h2>Dashboard Overview</h2>

  <div class="cards">

    <div class="card">
      <h3>Total Courses</h3>
      <h2>6</h2>
      <p>Enrolled Courses</p>
    </div>

    <div class="card">
      <h3>Attendance</h3>
      <h2>85%</h2>
      <p>Overall Attendance</p>
    </div>

    <div class="card">
      <h3>Assignments</h3>
      <h2>12</h2>
      <p>Completed Tasks</p>
    </div>

    <div class="card">
      <h3>Performance</h3>
      <h2>Excellent</h2>
      <p>Academic Progress</p>
    </div>

  </div>

  <div class="section">
    <h2>👋 Student Welcome</h2>
    <p>Enter your name to personalize your dashboard.</p>

    <input type="text" id="studentName"
           placeholder="Enter your name">

    <button onclick="welcomeStudent()">Submit</button>

    <p id="message"></p>
  </div>

</div>

<footer>
  <p>© 2026 Student Dashboard | Built with Node.js</p>
</footer>

<script>
function welcomeStudent() {
  const name = document.getElementById("studentName").value.trim();

  if (name === "") {
    document.getElementById("message").textContent =
      "Please enter your name!";
  } else {
    document.getElementById("message").textContent =
      "Welcome, " + name + "! Have a great learning day!";
  }
}
</script>

</body>
</html>
  `);
});

server.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
