import "dotenv/config";
import {ethers} from 'ethers';

// Setup connection
const URL = `https://eth-sepolia.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`
const provider = new ethers.JsonRpcProvider(URL)

// Define "Application Binary Interface"
const ERC20_ABI = [
  "function name() view returns (string)",
  "function decimals() view returns (uint8)",
  "function symbol() view returns (string)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
]

// Setup contract
const ERC20_ADDRESS = "0x779877A7B0D9E8603169DdbD7836e478b4624789" // Sepolia LINK
const contract = new ethers.Contract(ERC20_ADDRESS, ERC20_ABI, provider)

async function main() {
  // Get contract state
  const name = await contract.name()
  const decimals = await contract.decimals()
  const symbol = await contract.symbol()
  const totalSupply = await contract.totalSupply()

  // Log contract state
  console.log(`\nReading from ${ERC20_ADDRESS}\n`)
  console.log(`Name: ${name}`)
  console.log(`Symbol: ${symbol}`)
  console.log(`Decimals: ${decimals}`)
  console.log(`Total Supply: ${ethers.formatUnits(totalSupply, decimals)}\n`)

  // Get ERC20 balance - Sepolia LINK holders
  const HOLDERS = [
    "0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc45", // Uniswap V3 Router
    "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D", // Uniswap V2 Router
    "0x514910771AF9Ca656af840dff83E8264EcF986CA"  // LINK token contract
  ]

  for (const holder of HOLDERS) {
    try {
      const balance = await contract.balanceOf(holder)
      console.log(`Balance of ${holder}: ${ethers.formatUnits(balance, decimals)} ${symbol}`)
    } catch (error) {
      console.log(`Error checking ${holder}: ${error.message}`)
    }
  }
 
  
}

main()