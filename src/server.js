// server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sheetsRouter } from './routes/sheets.js';
import { authRouter } from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: [
    'http://localhost:5173'
  ],
  credentials: true,
}));

app.use(express.json());

// Routes
app.use('/api/auth', authRouter);
app.use('/api', sheetsRouter);

// Enhanced landing page
app.get('/', (req, res) => {
  const landingPage = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>POS Backend API</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: #333;
                line-height: 1.6;
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
            }
            
            .container {
                max-width: 800px;
                width: 100%;
                background: white;
                border-radius: 15px;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
                overflow: hidden;
            }
            
            .header {
                background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
                color: white;
                padding: 40px 30px;
                text-align: center;
            }
            
            .header h1 {
                font-size: 2.5rem;
                margin-bottom: 10px;
                font-weight: 700;
            }
            
            .header p {
                font-size: 1.2rem;
                opacity: 0.9;
                font-weight: 300;
            }
            
            .status-badge {
                display: inline-block;
                background: #27ae60;
                color: white;
                padding: 5px 15px;
                border-radius: 20px;
                font-size: 0.9rem;
                margin-top: 15px;
                font-weight: 600;
            }
            
            .content {
                padding: 40px 30px;
            }
            
            .endpoints {
                background: #f8f9fa;
                border-radius: 10px;
                padding: 25px;
                margin: 25px 0;
            }
            
            .endpoints h2 {
                color: #2c3e50;
                margin-bottom: 20px;
                font-size: 1.5rem;
            }
            
            .endpoint-item {
                background: white;
                padding: 15px 20px;
                margin: 10px 0;
                border-radius: 8px;
                border-left: 4px solid #3498db;
                box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
            }
            
            .method {
                display: inline-block;
                background: #3498db;
                color: white;
                padding: 4px 12px;
                border-radius: 4px;
                font-weight: 600;
                font-size: 0.8rem;
                margin-right: 10px;
            }
            
            .method.get { background: #27ae60; }
            .method.post { background: #f39c12; }
            .method.put { background: #2980b9; }
            .method.delete { background: #e74c3c; }
            
            .path {
                font-family: 'Courier New', monospace;
                font-weight: 600;
                color: #2c3e50;
            }
            
            .description {
                color: #7f8c8d;
                margin-top: 8px;
                font-size: 0.95rem;
            }
            
            .info-section {
                margin: 25px 0;
            }
            
            .info-section h2 {
                color: #2c3e50;
                margin-bottom: 15px;
                font-size: 1.5rem;
            }
            
            .tech-stack {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
                margin-top: 15px;
            }
            
            .tech-badge {
                background: #e74c3c;
                color: white;
                padding: 8px 15px;
                border-radius: 20px;
                font-size: 0.85rem;
                font-weight: 600;
            }
            
            .footer {
                text-align: center;
                padding: 20px;
                background: #f8f9fa;
                color: #7f8c8d;
                font-size: 0.9rem;
            }
            
            @media (max-width: 600px) {
                .header h1 { font-size: 2rem; }
                .header p { font-size: 1rem; }
                .content { padding: 25px 20px; }
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🚀 POS Backend API</h1>
                <p>Powerful Point of Sale System Backend</p>
                <div class="status-badge">🟢 Server Running on Port ${PORT}</div>
            </div>
            
            <div class="content">
                <div class="info-section">
                    <h2>📋 API Overview</h2>
                    <p>This backend service provides a Google Sheets API (with OAuth2.0 Consent) for managing Point of Sale operations, including authentication, inventory management, and sales tracking. </p>
                </div>
                
                <div class="endpoints">
                    <h2>🔗 Available Endpoints</h2>
                    
                    <div class="endpoint-item">
                        <span class="method get">GET</span>
                        <span class="path">/api/auth/*</span>
                        <div class="description">Authentication and user management endpoints</div>
                    </div>
                    
                    <div class="endpoint-item">
                        <span class="method get">GET</span>
                        <span class="path">/api/sheets/*</span>
                        <div class="description">Google Sheets integration for data management</div>
                    </div>
                    
                    <div class="endpoint-item">
                        <span class="method post">POST</span>
                        <span class="path">/api/sheets/*</span>
                        <div class="description">Create and update sheet records</div>
                    </div>
                    
                    <div class="endpoint-item">
                        <span class="method">WS</span>
                        <span class="path">WebSocket Support</span>
                        <div class="description">Real-time updates for connected clients</div>
                    </div>
                </div>
                
                <div class="info-section">
                    <h2>🛠 Technology Stack</h2>
                    <div class="tech-stack">
                        <span class="tech-badge">Express.js</span>
                        <span class="tech-badge">Node.js</span>
                        <span class="tech-badge">CORS</span>
                        <span class="tech-badge">Environment Variables</span>
                        <span class="tech-badge">REST API</span>
                    </div>
                </div>
            </div>
            
            <div class="footer">
                <p>© ${new Date().getFullYear()} POS Backend API | Built with Express.js</p>
            </div>
        </div>
    </body>
    </html>
  `;
  
  res.send(landingPage);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});