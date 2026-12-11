const express = require('express');
const app = express();

// Use port 4000 for local development
const port = process.argv.length > 2 ? process.argv[2] : 4000;

// Serve static files from the public directory
app.use(express.static('public'));

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});