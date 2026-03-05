import hre from "hardhat";

async function main() {

  const contractAddress = "0x07f191675058c5CDa3f2545f4499D430dc91b4c5";

  const [signer] = await hre.ethers.getSigners();

  console.log("Using wallet:", signer.address);

  const identity = await hre.ethers.getContractAt("Identity", contractAddress);

  console.log("\n===== Register Identity Test =====");

  try {

    const startTime = Date.now();

    const tx = await identity.registerIdentity(
      "Bhavesh",
      "bhavesh05@email.com"
    );

    const receipt = await tx.wait();

    const endTime = Date.now();

    console.log("Transaction Hash:", receipt.hash);
    console.log("Gas Used:", receipt.gasUsed.toString());
    console.log("Registration Latency:", (endTime - startTime) / 1000, "seconds");

  } catch (error) {

    console.log("Registration skipped (user already registered)");

  }

  console.log("\n===== Verify Identity Test =====");

  const verifyStart = Date.now();

  const data = await identity.verifyIdentity(signer.address);

  const verifyEnd = Date.now();

  console.log("Name:", data[0]);
  console.log("Email:", data[1]);
  console.log("Verify Latency:", (verifyEnd - verifyStart) / 1000, "seconds");

}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});