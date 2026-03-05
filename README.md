# Blockchain Identity Management Performance Evaluation

## Project Overview

This project implements a **blockchain-based identity management prototype** and evaluates the **performance of blockchain platforms for identity operations**. The system allows users to register and verify identities using **Ethereum smart contracts**.

The objective of this research is to experimentally measure **key performance metrics**, including:

* Transaction Cost (Gas Usage)
* Transaction Latency
* System Throughput

These metrics help analyze the **scalability and practicality of blockchain for identity management systems**.

---

## Problem Statement

Traditional identity management systems rely on centralized authorities, which introduces risks such as data breaches, identity theft, and single points of failure. Blockchain technology offers a decentralized approach where identity data can be securely managed through smart contracts.

However, blockchain systems often face challenges related to **transaction cost, latency, and scalability**. This project evaluates these performance factors by implementing a blockchain identity prototype and measuring real experimental results.

---

## Objectives

* Implement a blockchain-based identity registration system using smart contracts.
* Deploy the identity system on an Ethereum test network.
* Measure transaction cost (gas usage) during identity registration.
* Measure transaction latency for identity operations.
* Evaluate system throughput by performing multiple verification requests.
* Analyze the performance limitations of blockchain-based identity systems.

---

## System Architecture

The system consists of the following components:

User Application
↓
Node.js Scripts
↓
Smart Contract (Solidity)
↓
Ethereum Sepolia Test Network
↓
Blockchain Storage

Users interact with the smart contract through scripts that perform identity registration and verification operations.

---

## Technologies Used

**Blockchain**

* Ethereum (Sepolia Test Network)

**Smart Contract Development**

* Solidity

**Development Framework**

* Hardhat

**Programming Language**

* JavaScript / Node.js

**Wallet Integration**

* MetaMask

**RPC Provider**

* Alchemy

**Version Control**

* Git and GitHub

---

## Project Structure

```
blockchain-identity-project
│
├── README.md
├── .gitignore
│
├── ethereum
│   ├── contracts
│   │   └── Identity.sol
│   │
│   ├── scripts
│   │   ├── deploy.js
│   │   ├── interact.js
│   │   └── throughputTest.js
│   │
│   ├── hardhat.config.ts
│   ├── package.json
│   └── tsconfig.json
│
└── results
```

---

## Smart Contract Functionality

The smart contract provides two main operations:

### Identity Registration

Stores user identity information on the blockchain.

```
registerIdentity(string name, string email)
```

### Identity Verification

Retrieves stored identity information for a user.

```
verifyIdentity(address userAddress)
```

---

## Performance Evaluation

The prototype was deployed on the **Ethereum Sepolia Test Network** and performance metrics were recorded.

### Experimental Results

| Operation         | Gas Used | Latency        |
| ----------------- | -------- | -------------- |
| Register Identity | 95567    | 13.737 seconds |
| Verify Identity   | 0        | 0.079 seconds  |

### Throughput Test

| Requests | Total Time    | Throughput        |
| -------- | ------------- | ----------------- |
| 10       | 1.382 seconds | 7.24 requests/sec |

---

## Key Observations

* Identity registration operations require **gas and block confirmation**, resulting in higher latency.
* Verification operations are **read-only calls**, making them faster and gas-free.
* Blockchain systems provide strong security but may face **scalability challenges** for large-scale identity systems.

---

## How to Run the Project

### Install Dependencies

```
npm install
```

### Compile Smart Contract

```
npx hardhat compile
```

### Deploy Smart Contract

```
npx hardhat run scripts/deploy.js --network sepolia
```

### Test Identity Registration and Verification

```
npx hardhat run scripts/interact.js --network sepolia
```

### Run Throughput Test

```
npx hardhat run scripts/throughputTest.js --network sepolia
```

---

## Research Contribution

This project demonstrates how blockchain technology can be used to build decentralized identity management systems while experimentally evaluating the performance characteristics of blockchain networks.

The findings help understand the **trade-offs between security, decentralization, and scalability** in blockchain-based identity solutions.

---

## Author

Bhavesh Parihar
B.Tech CSE (FullStack)
K.R Mangalam University

