const { expect } = require("chai");
const { ethers } = require("hardhat");
const { FHE, getKeyPair, getReencrypt } = require("fhevmjs");

describe("EncryptedCounter", function () {
  let counter;
  let owner;
  let user1;
  let instance;

  beforeEach(async function () {
    [owner, user1] = await ethers.getSigners();
    
    // Get FHE keys
    const { publicKey, privateKey } = getKeyPair();
    instance = { publicKey, privateKey };
    
    // Deploy contract
    const Counter = await ethers.getContractFactory("EncryptedCounter");
    counter = await Counter.deploy();
    await counter.waitForDeployment();
  });

  describe("increment()", function () {
    it("should allow anyone to increment", async function () {
      const tx = await counter.connect(user1).increment();
      await tx.wait();
      
      // Owner should be able to read count
      const count = await counter.getCount();
      expect(count).to.equal(1);
    });

    it("should track multiple increments", async function () {
      await counter.increment();
      await counter.increment();
      await counter.increment();
      
      const count = await counter.getCount();
      expect(count).to.equal(3);
    });
  });

  describe("getCount()", function () {
    it("should allow owner to read count", async function () {
      await counter.increment();
      await counter.increment();
      
      const count = await counter.getCount();
      expect(count).to.equal(2);
    });

    it("should revert if non-owner tries to read", async function () {
      await expect(counter.getCount())
        .to.be.revertedWith("Only owner can read count");
    });
  });

  describe("reset()", function () {
    it("should allow owner to reset", async function () {
      await counter.increment();
      await counter.increment();
      
      await counter.reset();
      const count = await counter.getCount();
      expect(count).to.equal(0);
    });

    it("should revert if non-owner tries to reset", async function () {
      await expect(counter.connect(user1).reset())
        .to.be.revertedWith("Only owner can reset");
    });
  });

  describe("isGreaterThan()", function () {
    it("should return true when count >= threshold", async function () {
      await counter.increment();
      await counter.increment();
      
      const result = await counter.isGreaterThan(1);
      expect(result).to.be.true;
    });

    it("should return false when count < threshold", async function () {
      await counter.increment();
      
      const result = await counter.isGreaterThan(5);
      expect(result).to.be.false;
    });
  });
});
