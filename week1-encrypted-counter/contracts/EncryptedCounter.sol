// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "fhevm/lib/TFHE.sol";

/**
 * @title EncryptedCounter
 * @dev A simple counter where the count value is encrypted
 * 
 * TASK: Complete this contract
 * 
 * Features to implement:
 * 1. increment() - Anyone can increment by 1
 * 2. incrementBy(uint64 amount) - Increment by custom amount  
 * 3. getCount() - Only owner can read the count
 * 4. reset() - Only owner can reset to 0
 * 5. isGreaterThan(uint64 threshold) - Check if count >= threshold
 */
contract EncryptedCounter {
    // TODO: Add state variables
    // Hint: You need an encrypted counter and an owner address
    
    event Incremented();
    event CountDecrypted(address viewer, uint64 value);
    
    constructor() {
        // TODO: Set up owner
    }
    
    /**
     * @dev Increment the counter by 1 (anyone can call)
     */
    function increment() public {
        // TODO: Add 1 to the counter
        // Use TFHE.asEuint64(1) to create encrypted 1
        // Use TFHE.add() to add
        // Use TFHE.allowThis() to allow the contract to manage the result
        
        emit Incremented();
    }
    
    /**
     * @dev Increment by a custom encrypted amount
     * @param encryptedAmount The amount to increment (encrypted)
     * @param inputProof FHE proof for input
     */
    function incrementBy(einput encryptedAmount, bytes calldata inputProof) public {
        // TODO: Decrypt the amount and add to counter
        // Use TFHE.asEuint64(encryptedAmount, inputProof) to decrypt
    }
    
    /**
     * @dev Get current count (only owner can decrypt)
     * @return The decrypted count
     */
    function getCount() public view returns (uint64) {
        // TODO: Only owner can call this
        // TODO: Decrypt and return the count
        return 0; // Replace with actual decryption
    }
    
    /**
     * @dev Reset counter to zero (owner only)
     */
    function reset() public {
        // TODO: Reset counter to 0
    }
    
    /**
     * @dev Check if count is greater than threshold
     * @param threshold The threshold to compare
     * @return True if count >= threshold
     */
    function isGreaterThan(uint64 threshold) public view returns (bool) {
        // TODO: Compare encrypted count to threshold
        // Use TFHE.ge() for greater-than-or-equal
        return false;
    }
}
