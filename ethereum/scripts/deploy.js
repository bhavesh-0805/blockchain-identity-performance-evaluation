import hre from "hardhat";

async function main() {

  const Identity = await hre.ethers.getContractFactory("Identity");

  const identity = await Identity.deploy();

  await identity.waitForDeployment();

  console.log("Identity contract deployed to:", identity.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});