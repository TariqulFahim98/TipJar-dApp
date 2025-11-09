const hre = require('hardhat');

async function main(){
    console.log("TipJar Is Being Deployed!!!...");

    const TipJar = await hre.ethers.getContractFactory("TipJar");
    const tipJar = await TipJar.deploy();
    await tipJar.deployed();

  console.log(`TipJar deployed to: ${tipJar.address}`); 
}
main()
.then(()=>process.exit(0))
.catch((error)=>{
    console.error("error",error);
    process.exit(1);
});