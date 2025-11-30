// Import packages
import "dotenv/config";
import {ethers} from 'ethers';
import {ADDRESS} from '../config-helper.js'

// Setup connection
const URL = `https://eth-sepolia.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`
const provider = new ethers.JsonRpcProvider(URL)



async function main() {
  // Get balance
  const balance = await provider.getBalance(ADDRESS)
  // Log balance
  console.log(ethers.formatUnits(balance, 18))
}

main().then().catch(error => console.log(error))