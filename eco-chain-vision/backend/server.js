const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const crypto = require('crypto');

const Waste = require('./models/waste');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Mock Database Connection (replace with your actual MongoDB connection string)
mongoose.connect('mongodb://localhost:27017/eco-chain-vision');

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// In-memory simulation for bin levels and user tokens
let binLevels = {
  'Plastic': 0,
  'Organic': 0,
  'Paper': 0,
};
let userEcoTokens = 0;

const BIN_CAPACITY = 100; // items

// API Endpoint to log waste
app.post('/log_waste', async (req, res) => {
  const { itemType, weight } = req.body;
  const binId = 'BIN-001'; // Static bin ID for this simulation

  // 1. Core Web3 Integration (Mocked)
  const mockTransactionHash = `0x${crypto.randomBytes(32).toString('hex')}`;

  // 2. Persistent Storage
  const newWaste = new Waste({
    itemType,
    weight,
    binId,
    mockTransactionHash,
  });

  // ggg
  try {
    const savedWaste = await newWaste.save();

    // 3. Simulated Bin Management
    if (binLevels[itemType] !== undefined) {
      binLevels[itemType]++;
    }

    // 4. Eco-Token Reward System (Mocked)
    let reward = 0;
    if (itemType === 'Plastic') {
      reward = 10;
    } else if (itemType === 'Organic') {
      reward = 5;
    } else if (itemType === 'Paper') {
      reward = 7;
    }
    userEcoTokens += reward;

    res.status(201).json({
      message: 'Waste logged successfully',
      waste: savedWaste,
      binLevels,
      userEcoTokens,
      reward,
    });
  } catch (error) {
    res.status(400).json({ message: 'Error logging waste', error });
  }
});

// API Endpoint to get current state
app.get('/state', async (req, res) => {
    try {
        const auditTrail = await Waste.find().sort({ timestamp: -1 });
        res.status(200).json({
            binLevels,
            userEcoTokens,
            auditTrail,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching state', error });
    }
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
