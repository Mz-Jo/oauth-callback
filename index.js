const express = require('express');
const app = express();

app.get('/', (req, res) => {
  const code = req.query.code;
  if (code) {
    console.log('OAuth code received:', code);
    res.send(`Code received: ${code}. You can close this window.`);
  } else {
    res.send('No code received. Please complete the OAuth flow.');
  }
});

app.listen(3000, () => {
  console.log('OAuth callback server running on port 3000');
});
