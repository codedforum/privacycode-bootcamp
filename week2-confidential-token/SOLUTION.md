// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "fhevm/lib/TFHE.sol";

/**
 * @title EncryptedCounter (SOLUTION)
 * @dev A simple counter where the count value is encrypted
 */
contract EncryptedCounter {
    // Encrypted counter - nobody can see the value except owner
    euint64 private _count;
    
    // Owner address (plain)
    address public owner;
    
    event Incremented();
    event CountDecrypted(address viewer, uint64 value);
    
    constructor() {
        owner = msg.sender;
        // Initialize to encrypted 0
        _count = TFHE.asEuint64(0);
    }
    
    /**
     * @dev Increment the counter by 1 (anyone can call)
     */
    function increment() public {
        euint64 one = TFHE.asEuint64(1);
        _count = TFHE.add(_count, one);
        TFHE.allowThis(_count);
        emit Incremented();
    }
    
    /**
     * @dev Increment by a custom amount
     */
    function incrementBy(einput encryptedAmount, bytes calldata inputProof) public {
        euint64 amount = TFHE.asEuint64(encryptedAmount, inputProof);
        _count = TFHE.add(_count, amount);
        TFHE.allowThis(_count);
        emit Incremented();
    }
    
    /**
     * @dev Get current count (only owner can decrypt)
     */
    function getCount() public view returns (uint64) {
        require(msg.sender == owner, "Only owner can read count");
        return TFHE.decrypt(_count);
    }
    
    /**
     * @dev Reset counter to zero (owner only)
     */
    function reset() public {
        require(msg.sender == owner, "Only owner can reset");
        _count = TFHE.asEuint64(0);
        TFHE.allowThis(_count);
    }
    
    /**
     * @dev Check if count is greater than threshold
     */
    function isGreaterThan(uint64 threshold) public view returns (bool) {
        euint64 encryptedThreshold = TFHE.asEuint64(threshold);
        ebool result = TFHE.ge(_count, encryptedThreshold);
        return TFHE.decrypt(result);
    }
}
