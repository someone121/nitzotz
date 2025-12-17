require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static files from the React app build directory
app.use(express.static(path.join(__dirname, '../front/build')));

app.post('/api/submit-lead', async (req, res) => {
  try {
    const googleScriptUrl = process.env.REACT_APP_GOOGLE_APPS_SCRIPT_URL;

    if (!googleScriptUrl) {
      return res.status(400).json({ success: false, error: 'Google Apps Script URL not configured' });
    }

    const response = await axios.post(googleScriptUrl, req.body);
    res.json(response.data);
  } catch (error) {
    console.error('Error forwarding request:', error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Catch-all handler: serve React app for any other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../front/build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
