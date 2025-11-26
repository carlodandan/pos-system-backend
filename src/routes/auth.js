// routes/auth.js
import express from 'express';
import { OAuth2Client } from 'google-auth-library';
import { google } from 'googleapis';

const router = express.Router();

// In-memory store (use DB in production)
const userStore = new Map();

const oauth2Client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Google Login - FIXED ENDPOINT
router.post('/google', async (req, res) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({ error: "Missing ID token" });
    }

    const ticket = await oauth2Client.verifyIdToken({
      idToken: idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    // Generate session token
    const sessionToken = `user_${Date.now()}_${Math.random().toString(36).slice(2)}`;

    // Create user object matching frontend User interface
    const userData = {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      picture: payload.picture,
      role: 'admin', // Default role for Google users
      spreadsheetId: null,
    };

    // Store user session
    userStore.set(sessionToken, {
      ...userData,
      connectedAt: new Date(),
      userAuth: null,
    });

    res.json({
      success: true,
      sessionToken,
      user: userData, // Return the full user object
    });

  } catch (err) {
    console.error("Google Auth Error:", err);
    res.status(401).json({ error: "Google authentication failed" });
  }
});

// Connect Google Sheet - FIXED ENDPOINT
router.post('/connect-sheet', async (req, res) => {
  try {
    const { spreadsheetId, accessToken } = req.body; // Add accessToken from frontend
    const sessionToken = req.headers.authorization?.replace("Bearer ", "");

    if (!sessionToken) {
      return res.status(401).json({ error: "No session token" });
    }

    const userData = userStore.get(sessionToken);
    if (!userData) {
      return res.status(401).json({ error: "Invalid session" });
    }

    if (!accessToken) {
      return res.status(400).json({ error: "Missing access token" });
    }

    // Set up OAuth2 client for Sheets API
    const sheetsAuth = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    sheetsAuth.setCredentials({
      access_token: accessToken,
      // You might also need to set scope
    });

    // Store both spreadsheetId AND the auth client
    userData.spreadsheetId = spreadsheetId;
    userData.userAuth = sheetsAuth; // This was previously null!

    userStore.set(sessionToken, userData);

    // Update the user object to return
    const updatedUser = {
      ...userData,
      spreadsheetId: spreadsheetId,
    };

    res.json({ 
      success: true, 
      message: "Google Sheet connected",
      user: updatedUser
    });

  } catch (err) {
    console.error("Sheet Connection Error:", err);
    res.status(400).json({ error: "Failed to connect Google Sheet" });
  }
});

// Authentication middleware
export const authenticateUser = (req, res, next) => {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "No session token" });

  const userData = userStore.get(token);
  if (!userData) return res.status(401).json({ error: "Invalid session" });
  
  // Don't require spreadsheetId for all routes - some might work without it
  req.user = userData;
  req.sessionToken = token;
  next();
};

export { router as authRouter };