const express = require('express');
const path = require('path');
const app = express();

// Serve static files from src folder
app.use(express.static(path.join(__dirname, 'src')));

// Default route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'src', 'index.html'));
});

// Cloud Foundry provides PORT via environment variable
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`App running on port ${port}`);
});
