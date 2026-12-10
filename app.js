
const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>CloudDeploy | DevOps Dashboard</title>

        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
                font-family: Arial, sans-serif;
            }

            body {
                background: #f1f5f9;
                color: #1e293b;
            }

            header {
                background: #0f172a;
                color: white;
                padding: 22px 8%;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            header h2 {
                color: #38bdf8;
            }

            .status {
                background: #14532d;
                color: #86efac;
                padding: 9px 16px;
                border-radius: 20px;
                font-size: 13px;
            }

            .hero {
                background: linear-gradient(120deg, #0f172a, #1e3a8a);
                color: white;
                padding: 75px 8%;
            }

            .hero h1 {
                font-size: 42px;
                margin-bottom: 18px;
            }

            .hero p {
                color: #cbd5e1;
                font-size: 17px;
                line-height: 1.7;
                max-width: 650px;
            }

            .container {
                padding: 45px 8%;
            }

            .section-title {
                margin-bottom: 22px;
                font-size: 24px;
            }

            .cards {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 20px;
            }

            .card {
                background: white;
                padding: 25px;
                border-radius: 12px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.05);
            }

            .card h3 {
                color: #64748b;
                font-size: 14px;
                margin-bottom: 14px;
            }

            .card h2 {
                font-size: 23px;
            }

            .green {
                color: #16a34a;
            }

            .pipeline {
                background: white;
                padding: 28px;
                border-radius: 12px;
                margin-top: 35px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.05);
            }

            .pipeline-steps {
                display: flex;
                flex-wrap: wrap;
                gap: 15px;
                margin-top: 25px;
            }

            .step {
                flex: 1;
                min-width: 130px;
                padding: 20px;
                background: #eff6ff;
                border-radius: 10px;
                text-align: center;
            }

            .step span {
                display: block;
                color: #16a34a;
                font-size: 13px;
                margin-top: 10px;
                font-weight: bold;
            }

            .tech {
                margin-top: 30px;
                display: flex;
                flex-wrap: wrap;
                gap: 12px;
            }

            .tech span {
                background: #dbeafe;
                color: #1d4ed8;
                padding: 10px 17px;
                border-radius: 20px;
                font-size: 14px;
            }

            footer {
                background: #0f172a;
                color: #cbd5e1;
                text-align: center;
                padding: 25px;
                margin-top: 30px;
            }

            @media(max-width: 600px) {
                .hero h1 {
                    font-size: 30px;
                }

                header {
                    padding: 20px 5%;
                }

                .container {
                    padding: 30px 5%;
                }
            }
        </style>
    </head>

    <body>

        <header>
            <h2>CloudDeploy</h2>
            <div class="status">● Application Online</div>
        </header>

        <section class="hero">
            <h1>Automated CI/CD Deployment</h1>

            <p>
                A Node.js web application demonstrating an automated
                software delivery workflow using GitHub Actions,
                Docker and Docker Hub.
            </p>
        </section>

        <main class="container">

            <h2 class="section-title">Deployment Overview</h2>

            <div class="cards">

                <div class="card">
                    <h3>APPLICATION STATUS</h3>
                    <h2 class="green">● Online</h2>
                </div>

                <div class="card">
                    <h3>APPLICATION</h3>
                    <h2>Node.js</h2>
                </div>

                <div class="card">
                    <h3>CONTAINERIZATION</h3>
                    <h2>Docker</h2>
                </div>

                <div class="card">
                    <h3>CI/CD PLATFORM</h3>
                    <h2>GitHub Actions</h2>
                </div>

            </div>

            <section class="pipeline">

                <h2>CI/CD Pipeline Workflow</h2>

                <div class="pipeline-steps">

                    <div class="step">
                        <h3>01</h3>
                        <b>Code</b>
                        <span>✓ Source Code</span>
                    </div>

                    <div class="step">
                        <h3>02</h3>
                        <b>Test</b>
                        <span>✓ Automated Tests</span>
                    </div>

                    <div class="step">
                        <h3>03</h3>
                        <b>Build</b>
                        <span>✓ Docker Image</span>
                    </div>

                    <div class="step">
                        <h3>04</h3>
                        <b>Publish</b>
                        <span>✓ Docker Hub</span>
                    </div>

                </div>

            </section>

            <section style="margin-top: 40px;">
                <h2 class="section-title">Technologies Used</h2>

                <div class="tech">
                    <span>Node.js</span>
                    <span>Git</span>
                    <span>GitHub</span>
                    <span>GitHub Actions</span>
                    <span>Docker</span>
                    <span>Docker Hub</span>
                    <span>Linux</span>
                </div>
            </section>

        </main>

        <footer>
            <p>CloudDeploy | DevOps CI/CD Internship Project</p>
            <p style="margin-top: 8px;">
                Built with Node.js and Docker
            </p>
        </footer>

    </body>
    </html>
    `);
});

server.listen(PORT, () => {
    console.log(`CloudDeploy application running at http://localhost:${PORT}`);
});
