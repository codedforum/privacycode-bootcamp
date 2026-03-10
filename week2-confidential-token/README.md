# Week 2: Confidential Token

Build your first privacy-preserving ERC-20 token! 🔐

## What You're Building

An ERC-20 token where:
- **Balances are encrypted** - Nobody can see how much you hold
- **Transfer amounts are private** - Only sender/recipient know the amount
- **Compliance features** - Optional whitelist for regulatory needs

## Why This Matters

Confidential tokens are the foundation of private DeFi:
- No more front-running based on wallet size
- Privacy for business transactions
- Regulatory-friendly with optional whitelists

## Quick Start

```bash
cd week2-confidential-token
npm install
docker run -p 8545:8545 ghcr.io/zama/fhevm:latest
npm run compile
npm run test
```

## Your Tasks

### Required (60 points)

1. **Encrypted Balances**
   - Use `mapping(address => euint64)` for balances
   - Implement `balanceOf()` returning encrypted balance
   - Implement `decryptedBalanceOf()` for self-inspection

2. **Private Transfers**
   - Transfer amounts encrypted on-chain
   - Use `TFHE.ge()` for balance checks
   - Use `TFHE.add()` and `TFHE.sub()` for arithmetic

3. **Allowances**
   - `approve()` - Set spending limit (encrypted)
   - `transferFrom()` - Spend approved amount

### Required (40 points)

4. **Whitelist Compliance**
   - `setWhitelist()` - Owner can add/remove accounts
   - Transfers only allowed for whitelisted accounts

5. **Minting**
   - `mint()` - Owner can create new tokens

### Bonus (+20 each)

6. **Transfer Restrictions** - Max transfer amount per tx
7. **Time Locks** - Transfers only allowed after certain time
8. **Pausable** - Owner can pause all transfers

## Key Concepts

### Encrypted Balance Flow

```
User A (100 tokens) → Transfer 50 → User B (50 tokens)
                    ↓
         On-chain: encrypted(100) - encrypted(50) = encrypted(50)
                    ↓
         Only A knows they sent 50
         Only B knows they received 50
         Network sees: encrypted blob → encrypted blob
```

### TFHE Operations

```solidity
// Check if balance >= amount (encrypted)
ebool canTransfer = TFHE.ge(balance, amount);
require(TFHE.decrypt(canTransfer), "Insufficient balance");

// Subtract (encrypted)
euint64 newBalance = TFHE.sub(balance, amount);

// Add (encrypted)
euint64 newBalance = TFHE.add(balance, amount);
```

## Grading

| Requirement | Points |
|-------------|--------|
| Encrypted balances | 20 |
| Private transfers | 20 |
| Allowances | 20 |
| Whitelist compliance | 20 |
| Minting | 20 |
| Bonus features | +20 each |
| Documentation | 20 |

## Solution

See `SOLUTION.md` for complete implementation.

## Resources

- [ERC-20 Standard](https://eips.ethereum.org/EIPS/eip-20)
- [Zama FHEVM](https://docs.zama.ai)
- [Week 2 Lesson Videos](./lessons/)
