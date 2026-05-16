const cds = require('@sap/cds');
const express = require('express');
const path = require('path');

cds.on('bootstrap', app => {
  // app here is the CAP Express server
  app.use(express.static(path.join(__dirname, 'src')));

  app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'index.html'));
  });
});

// Start CAP server
module.exports = cds.server;
