# Week 1: Encrypted Counter

Welcome to your first FHE smart contract! 🎉

## What You're Building

An encrypted counter where:
- **Anyone** can increment the counter
- **Only the owner** can read the current value
- The count stays encrypted on-chain

## Why This Matters

This simple contract teaches the core FHE concepts:
1. **Encrypted storage** - Data stored as `euint64` (encrypted integer)
2. **Public operations** - Anyone can call `increment()`
3. **Private reads** - Only owner can decrypt via `getCount()`
4. **Access control** - Who can see what, defined in contract

## Quick Start

```bash
# Install dependencies
npm install

# Run local testnet (in another terminal)
docker run -p 8545:8545 ghcr.io/zama/fhevm:latest

# Compile contracts
npm run compile

# Run tests
npm run test

# Deploy locally
npm run deploy:local
```

## Your Tasks

### Required (100 points)

1. **Set up owner** (`constructor`)
   - Store the deployer address as `owner`

2. **Implement `increment()`**
   - Add 1 to `_count`
   - Use `TFHE.asEuint64(1)` to create encrypted 1
   - Use `TFHE.add()` to add
   - Use `TFHE.allowThis()` to allow contract to manage

3. **Implement `getCount()`**
   - Check `msg.sender == owner`
   - Use `TFHE.decrypt(_count)` to reveal value

4. **Implement `reset()`**
   - Only owner can call
   - Reset `_count` to encrypted 0

### Bonus (20 points each)

5. **`incrementBy(uint64 amount)`** - Accept custom increment amount
6. **`isGreaterThan(uint64 threshold)`** - Compare encrypted to plain

## Understanding the Code

```solidity
// This is stored ENCRYPTED on-chain
euint64 private _count;

// This is stored PLAIN (anyone can read)
address public owner;
```

### Encryption Flow

1. **Write**: `TFHE.asEuint64(5)` → encrypts 5 → stores as `euint64`
2. **Compute**: `TFHE.add(count, one)` → computes on encrypted data
3. **Read**: `TFHE.decrypt(count)` → only works if caller has permission

## Grading

| Requirement | Points |
|-------------|--------|
| Compiles without errors | 20 |
| increment() works | 15 |
| getCount() works (owner only) | 15 |
| reset() works (owner only) | 15 |
| incrementBy() bonus | +20 |
| isGreaterThan() bonus | +20 |
| Documentation | 15 |
| Encryption explanation | 20 |

## Resources

- [Zama FHEVM Docs](https://docs.zama.ai)
- [TFHE Library](https://github.com/zama-ai/fhevm)
- [FHEVM Examples](https://github.com/zama-ai/fhevm-examples)

## Need Help?

1. Check the `SOLUTION.md` file for reference
2. Ask in Discord #privacycode-help
3. Review Week 1 Day 4 lesson materials
