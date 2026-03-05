import hre from "hardhat";

async function main() {

  const contractAddress = "0x1F6A0074c3dF5b2a6c6918516192461610069Af5";

  const identity = await hre.ethers.getContractAt("Identity", contractAddress);

  const [signer] = await hre.ethers.getSigners();

  console.log("Using wallet:", signer.address);

  const totalRequests = 10;

  const startTime = Date.now();

  for (let i = 0; i < totalRequests; i++) {

    console.log(`Request ${i + 1}`);

    await identity.verifyIdentity(signer.address);

  }

  const endTime = Date.now();

  const totalTime = (endTime - startTime) / 1000;

  const throughput = totalRequests / totalTime;

  console.log("\n===== Throughput Result =====");

  console.log("Total Requests:", totalRequests);
  console.log("Total Time:", totalTime, "seconds");
  console.log("Throughput:", throughput, "requests/sec");

}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});