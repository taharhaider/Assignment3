# Blockchain Smart Contract Deployment with Truffle & Ganache

## Project Overview
This project demonstrates deploying a Solidity smart contract using Truffle Suite on a local Ganache blockchain. It includes a frontend interface for interacting with the deployed contract.

## Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)
- Ganache (GUI or CLI)

## Installation & Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Ganache
**Using Ganache GUI:**
- Open Ganache application
- Click "Quickstart"
- Note the RPC Server address (usually http://localhost:7545)

**Using Ganache CLI:**
```bash
ganache-cli
```

### Step 3: Configure Truffle
Edit `truffle-config.js` and update the contract address and gas settings if needed.

### Step 4: Compile Contract
```bash
truffle compile
```

### Step 5: Deploy Contract
```bash
truffle migrate
```

After deployment, note down the contract address displayed in the console.

## Frontend Setup

### Step 6: Update Frontend Configuration
1. Open `frontend/script.js`
2. Replace `const contractAddress = "0x...";` with your deployed contract address
3. Ensure the ABI is correctly pasted from `build/contracts/MyCounter.json`

### Step 7: Open Frontend
- Open `frontend/index.html` in your web browser
- Ensure Ganache is still running

## Testing

### Test the dApp
1. Click "Refresh Count" - displays current count
2. Click "Increment" - increases count
3. Click "Decrement" - decreases count
4. Click "Reset" - resets count to 0

### View Transactions
- Open Ganache and go to "Transactions" tab
- You'll see all transactions from your interactions

## Project Structure