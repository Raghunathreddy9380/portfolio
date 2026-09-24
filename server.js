require('dotenv').config();

const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const Contact = require('./models/Contact');

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || '0.0.0.0';
const mongoUri = process.env.MONGODB_URI;

function startServer(port, attemptsLeft = 5) {
  const server = app.listen(port, HOST, () => {
    console.log(`Portfolio backend running at http://${HOST}:${port}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE' && attemptsLeft > 0) {
      const nextPort = port + 1;
      console.log(`Port ${port} is busy. Retrying on ${nextPort}...`);
      startServer(nextPort, attemptsLeft - 1);
      return;
    }

    console.error('Server failed to start:', error.message);
    process.exit(1);
  });
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const messages = [];

async function connectDatabase() {
  if (!mongoUri) {
    console.log('No MONGODB_URI found. Running in local memory fallback mode.');
    return;
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
      autoIndex: true
    });
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    console.log('Falling back to in-memory storage for now.');
  }
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Portfolio backend is running' });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please fill in all fields.'
    });
  }

  const newMessage = {
    name,
    email,
    message,
    createdAt: new Date().toISOString()
  };

  try {
    if (mongoUri && mongoose.connection.readyState === 1) {
      await Contact.create(newMessage);
      console.log('Saved contact message to MongoDB:', newMessage);
    } else {
      messages.push(newMessage);
      console.log('Saved contact message to memory:', newMessage);
    }

    return res.status(200).json({
      success: true,
      message: 'Thank you for your message! I will get back to you soon.'
    });
  } catch (error) {
    console.error('Error saving contact message:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Unable to save your message right now. Please try again later.'
    });
  }
});

app.use(express.static(path.join(__dirname)));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return next();
  }

  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server error' });
});

connectDatabase().then(() => {
  startServer(PORT);
});
