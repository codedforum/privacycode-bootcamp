# Week 3: Advanced FHE Patterns

Level up your FHE skills with optimization, composability, and threshold cryptography! 🎓

## What You're Learning

1. **Gas Optimization** - Make FHE practical
2. **Composability** - FHE contracts talking to each other
3. **Threshold Decryption** - Enterprise-grade privacy

## This Week's Project

Build a **Threshold Wallet** where:
- Multiple guardians hold key shares
- Sensitive operations need threshold approvals (e.g., 3-of-5)
- No single party can decrypt alone

## Quick Start

```bash
cd week3-advanced-fhe
npm install
npm run compile
```

## Your Tasks

### Part 1: Architecture Document (40 points)

Write `ARCHITECTURE.md` covering:

1. **Threshold Cryptography Basics**
   - How threshold FHE works
   - Key generation ceremony
   - Partial decryption + aggregation

2. **Security Model**
   - What can 1 compromised guardian do?
   - What can 2 do?
   - Key loss recovery

3. **Gas Optimization**
   - Batch operations
   - Caching strategies
   - When to use FHE vs plain

### Part 2: Contract Implementation (30 points)

Complete `ThresholdWallet.sol`:
- [x] Guardian management
- [x] Encrypted balance
- [x] Operation proposal
- [x] Guardian approvals
- [x] Execution on threshold

### Part 3: Security Analysis (30 points)

Write `SECURITY.md` covering:
- Attack vectors
- Mitigation strategies
- Edge cases
- Disaster recovery

## Key Concepts

### Threshold Decryption

```
Guardian A: key share #1
Guardian B: key share #2  
Guardian C: key share #3
...
```

To decrypt:
1. Each guardian computes partial decryption
2. Combine 3+ partials → full decryption
3. Fewer than 3 → nothing useful

### Gas Optimization

| Technique | Savings |
|-----------|---------|
| Batch TFHE ops | 30-50% |
| Cache encrypted values | 20-30% |
| Reuse ebool results | 10-20% |
| Minimize decryptions | Variable |

### Composability

```solidity
// Contract A calls Contract B
contract Token {
    function transfer(address to, einput amount) public {
        // ...
        // Can call another FHE contract here
        otherContract.doSomething(encryptedAmount);
    }
}
```

## Grading

| Component | Points |
|-----------|--------|
| Architecture Document | 40 |
| Contract Implementation | 30 |
| Security Analysis | 30 |
| Bonus: Gas Analysis | +20 |
| Bonus: Implementation | +30 |

## Resources

- [Threshold Cryptography Paper](https://link/to/paper)
- [Zama Threshold Docs](https://docs.zama.ai/threshold)
- [MPC Key Generation](https://docs.zama.ai/mpc)
