import "dotenv/config";
import {ethers} from 'ethers';

// Setup connection
const URL = `https://eth-sepolia.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`
const provider = new ethers.JsonRpcProvider(URL)

// Define "Application Binary Interface"
const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
  "event Transfer(address indexed from, address indexed to, uint amount)"

];

// Setup contract
const ERC20_ADDRESS = '0x779877A7B0D9E8603169DdbD7836e478b4624789' // USDC Contract
const contract = new ethers.Contract(ERC20_ADDRESS, ERC20_ABI, provider)

const main = async () => {
  // Get block number
  const blockNumber = await provider.getBlockNumber()

  // Query events
  await contract.queryFilter('Transfer', blockNumber - 1, blockNumber)
}

main().then().catch(error => console.log(error))