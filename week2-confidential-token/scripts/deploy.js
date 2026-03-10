const hre = require("hardhat");

async function main() {
  console.log("Deploying EncryptedCounter...");
  
  const Counter = await hre.ethers.getContractFactory("EncryptedCounter");
  const counter = await Counter.deploy();
  
  await counter.waitForDeployment();
  const address = await counter.getAddress();
  
  console.log(`EncryptedCounter deployed to: ${address}`);
  
  // Save deployment address
  const fs = require("fs");
  const config = `
export const counterAddress = "${address}";
`;
  fs.writeFileSync("./deployments/address.js", config);
  
  console.log("Deployment complete!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
