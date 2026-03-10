# Week 4: Capstone Project

Build a production-ready FHE dApp from scratch! 🚀

## Choose Your Project

### Option 1: Private Prediction Market 🔮

**Concept:** A Polymarket where bet amounts stay hidden until resolution.

**Features:**
- Create markets on any topic
- Place encrypted bets (amounts hidden)
- View encrypted total pool (public can see size, not breakdown)
- Resolve markets (oracle or admin)
- Claim winnings

**FHE Use Cases:**
- Encrypted bet amounts
- Encrypted total pools
- Private order book

**Difficulty:** ⭐⭐⭐⭐

---

### Option 2: Confidential Lending Protocol 💰

**Concept:** A lending market where collateral and debt are encrypted.

**Features:**
- Deposit collateral (encrypted)
- Borrow against collateral (encrypted)
- Liquidation system (works on encrypted data)
- Interest accrual
- Repay loans

**FHE Use Cases:**
- Encrypted collateral amounts
- Encrypted debt positions
- Privacy-preserving liquidations

**Difficulty:** ⭐⭐⭐⭐⭐

---

### Option 3: Blind Auction Platform 🔔

**Concept:** Sealed-bid auctions where bids stay hidden until reveal.

**Features:**
- Create auction for NFT or token
- Place encrypted bids
- Bid reveal period
- Winner determination (highest bid)
- Automatic transfer

**FHE Use Cases:**
- Encrypted bid amounts
- Blind bidding
- Winner selection without reveal

**Difficulty:** ⭐⭐⭐

---

### Option 4: Private Lottery 🎰

**Concept:** Lottery with encrypted ticket purchases and on-chain winner selection.

**Features:**
- Buy tickets (amounts encrypted)
- Draw random winner (on-chain RNG)
- Jackpot distribution
- Multiple prize tiers
- Round management

**FHE Use Cases:**
- Encrypted ticket purchases
- Hidden jackpot size
- Private winner announcement

**Difficulty:** ⭐⭐⭐

---

## Project Structure

```
capstone/
├── contracts/
│   ├── main.sol           # Your main contract
│   └── interfaces/       # Interface definitions
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   └── hooks/
│   ├── package.json
│   └── vite.config.js
├── test/
│   └── *.js              # Comprehensive tests
├── scripts/
│   └── deploy.js         # Deployment scripts
├── README.md             # Project documentation
├── SECURITY.md           # Security considerations
└── ARCHITECTURE.md       # Design decisions
```

## Deliverables

### Required (60 points)

1. **Working Smart Contract**
   - Compiles without errors
   - All core features implemented
   - Proper access controls

2. **Tests**
   - Minimum 10 test cases
   - Cover happy path + edge cases
   - Gas usage documented

3. **Documentation**
   - README with setup instructions
   - Contract API documentation
   - Deployment guide

### Required (40 points)

4. **Security Considerations**
   - Known vulnerabilities addressed
   - Access control matrix
   - Upgrade plan (if any)

5. **Gas Analysis**
   - Cost per operation
   - Comparison to non-FHE alternative
   - Optimization suggestions

### Recommended (20 points)

6. **Frontend**
   - Basic UI working
   - Wallet connection
   - Core interactions

### Presentation (20 points)

7. **Demo Video (5 min)**
   - Walk through features
   - Show encrypted vs decrypted
   - Explain FHE value add

## Grading Rubric

| Component | Points |
|-----------|--------|
| Contract Functionality | 30 |
| Test Coverage | 15 |
| Security | 15 |
| Gas Efficiency | 10 |
| Documentation | 10 |
| Frontend (if included) | 20 |
| Presentation | 20 |
| **Total** | **120+** |

## Timeline

| Day | Focus |
|-----|-------|
| 1-2 | Design + Architecture |
| 3-4 | Core Contracts |
| 5 | Testing + Frontend |
| 6 | Polish + Demo Video |

## Getting Started

1. Choose your project
2. Write `ARCHITECTURE.md`
3. Implement contracts
4. Write tests
5. Build frontend
6. Create demo video
7. Submit!

## Starter Templates

Each option has a starter template in `./options/`:

```
options/
├── prediction-market/
├── lending-protocol/
├── blind-auction/
└── lottery/
```

## Support

- Discord: #capstone-help
- Office Hours: Daily 2-3 PM UTC
- Office Hours: Daily 8-9 PM UTC

## Examples from Previous Cohorts

- "FHE Bets" - Private prediction market (passed: 92%)
- "BlindBid" - NFT auction platform (passed: 88%)
- "PrivateLend" - Lending with hidden positions (passed: 95%)

---

**Ready to build the private future? Let's go! 🚀**
