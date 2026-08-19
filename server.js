const http = require('http');

const PORT = process.env.PORT || 3000;

// ==== EDIT THESE THREE LINES WITH YOUR OWN DETAILS ====
const STUDENT_NAME = "Mehreen Intizar";
const STUDENT_ID = "2329165";
const COURSE_NAME = "DevOps";
// ========================================================

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DevOps Docker Task</title>
  <style>
    * { box-sizing: border-box; }

    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at top left, #1e3a8a, #0f172a 60%);
      color: #e2e8f0;
      padding: 20px;
    }

    .card {
      background: rgba(30, 41, 59, 0.85);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(56, 189, 248, 0.25);
      padding: 45px 55px;
      border-radius: 18px;
      box-shadow: 0 20px 45px rgba(0,0,0,0.45);
      text-align: center;
      max-width: 480px;
      width: 100%;
      animation: fadeIn 0.6s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .logo {
      width: 60px;
      height: 60px;
      margin: 0 auto 18px;
      border-radius: 14px;
      background: linear-gradient(135deg, #38bdf8, #6366f1);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
    }

    h1 {
      color: #f8fafc;
      font-size: 24px;
      margin: 0 0 4px;
      letter-spacing: 0.3px;
    }

    .subtitle {
      color: #94a3b8;
      font-size: 13px;
      margin-bottom: 26px;
      text-transform: uppercase;
      letter-spacing: 1.5px;
    }

    .info-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid rgba(148, 163, 184, 0.15);
      border-radius: 10px;
      padding: 12px 18px;
      margin-bottom: 10px;
      text-align: left;
    }

    .info-label {
      color: #94a3b8;
      font-size: 13px;
      font-weight: 500;
    }

    .info-value {
      color: #f1f5f9;
      font-size: 15px;
      font-weight: 600;
    }

    .status {
      margin-top: 24px;
      padding: 14px;
      background: linear-gradient(135deg, #0ea5e9, #6366f1);
      color: #ffffff;
      border-radius: 10px;
      font-weight: 600;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .dot {
      width: 9px;
      height: 9px;
      background: #22c55e;
      border-radius: 50%;
      box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.25);
      animation: pulse 1.6s infinite;
    }

    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.5); }
      70% { box-shadow: 0 0 0 6px rgba(34, 197, 94, 0); }
      100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
    }

    footer {
      margin-top: 22px;
      font-size: 12px;
      color: #64748b;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="logo">🐳</div>
    <h1>DevOps Docker Task</h1>
    <div class="subtitle">Containerized Web Application</div>

    <div class="info-row">
      <span class="info-label">Student Name</span>
      <span class="info-value">${STUDENT_NAME}</span>
    </div>
    <div class="info-row">
      <span class="info-label">Student ID</span>
      <span class="info-value">${STUDENT_ID}</span>
    </div>
    <div class="info-row">
      <span class="info-label">Course</span>
      <span class="info-value">${COURSE_NAME}</span>
    </div>

    <div class="status">
      <span class="dot"></span>
      Running inside a Docker container
    </div>

    <footer>Node.js &bull; Docker &bull; Docker Hub</footer>
  </div>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
