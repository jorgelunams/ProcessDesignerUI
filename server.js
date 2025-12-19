const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// API endpoint to save catalog
app.post('/api/save-catalog', async (req, res) => {
  try {
    const catalogData = req.body;
    const timestamp = new Date().getTime();
    const filename = `api_catalog_modified_${timestamp}.json`;
    const filepath = path.join('C:', 'TelefonicaProcessAgent', 'Data', filename);

    // Ensure directory exists
    const dir = path.dirname(filepath);
    await fs.mkdir(dir, { recursive: true });

    // Write file
    await fs.writeFile(filepath, JSON.stringify(catalogData, null, 2), 'utf8');

    console.log(`File saved successfully: ${filepath}`);

    res.json({
      success: true,
      message: 'Catalog saved successfully',
      filename: filename,
      filepath: filepath
    });
  } catch (error) {
    console.error('Error saving file:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving catalog',
      error: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`API Server running on http://localhost:${PORT}`);
  console.log(`Save location: C:\\TelefonicaProcessAgent\\Data`);
});
