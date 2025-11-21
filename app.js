const http = require('http');
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');

  const html = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Heroku Demo</title>

      <style>
          body {
              margin: 0;
              padding: 0;
              display: flex;
              justify-content: center;
              align-items: center;
              height: 100vh;
              font-family: 'Arial', sans-serif;
              background: linear-gradient(135deg, #6a11cb, #2575fc);
              color: white;
              text-align: center;
          }

          .card {
              background: rgba(255, 255, 255, 0.15);
              padding: 40px;
              border-radius: 15px;
              backdrop-filter: blur(10px);
              box-shadow: 0 8px 16px rgba(0,0,0,0.2);
              animation: fadeIn 1.2s ease;
          }

          h1 {
              font-size: 32px;
              margin-bottom: 10px;
          }

          h2 {
              font-weight: 300;
              opacity: 0.9;
          }

          @keyframes fadeIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
          }
      </style>
  </head>
  <body>
      <div class="card">
          <h1>Nguyet - ST22B - 100147</h1>
          <h2>🚀 Demo Deploy Heroku</h2>
      </div>
  </body>
  </html>
  `;

  res.end(html);
});

server.listen(port, () => {
  console.log(`Server running at port ` + port);
});
