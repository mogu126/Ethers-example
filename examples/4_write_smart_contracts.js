import "dotenv/config";
import {ethers} from 'ethers';
import {RECEIVER} from '../config-helper.js'


// Import private key helper
import helpers from "../helpers/prompt.js"
const { promptForKey } = helpers

// Setup connection - Sepolia testnet
const URL = `https://eth-sepolia.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`
const provider = new ethers.JsonRpcProvider(URL)

// Define "Application Binary Interface"
const ERC20_ABI = [
  "function decimals() view returns (uint8)",
  "function balanceOf(address) view returns (uint256)",
  "function transfer(address to, uint amount) returns (bool)",
];

// Setup contract - Sepolia Link test token
const ERC20_ADDRESS = "0x779877A7B0D9E8603169DdbD7836e478b4624789" // Sepolia LINK
const contract = new ethers.Contract(ERC20_ADDRESS, ERC20_ABI, provider)


async function main() {
  const privateKey = await promptForKey()

  // Setup wallet
  const wallet = new ethers.Wallet(privateKey, provider)

  // Get ERC20 balances
  const senderBalanceBefore = await contract.balanceOf(wallet.address)
  const recieverBalanceBefore = await contract.balanceOf(RECEIVER)

  // Log ERC20 balances
  console.log(`\nReading from ${ERC20_ADDRESS}\n`)
  console.log(`Sender balance before: ${senderBalanceBefore}\n`)
  console.log(`Reciever balance before: ${recieverBalanceBefore}\n`)

  // Setup amount to transfer
  const Decimals = await contract.decimals()
  const amount = ethers.parseUnits("10", Decimals) // 10 LINK tokens, assuming 18 decimals


  // Create transaction
  const transaction = await contract.connect(wallet).transfer(RECEIVER, amount)

  // Wait transaction
  await transaction.wait()

  // Log transaction
  console.log(transaction)

  // Get ERC20 balances
  const senderBalanceAfter = await contract.balanceOf(wallet.address)
  const recieverBalanceAfter = await contract.balanceOf(RECEIVER)

  console.log(`\nBalance of sender: ${ethers.formatUnits(senderBalanceAfter, Decimals)}\n`)
  console.log(`Balance of reciever: ${ethers.formatUnits(recieverBalanceAfter, Decimals)}\n`)
}

main().then().catch(error => console.log(error))