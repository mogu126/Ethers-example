import "dotenv/config";
import {ethers} from 'ethers';

// Import private key helper
import helpers from "../helpers/prompt.js"
const { promptForKey } = helpers
import { RECEIVER } from '../config-helper.js'

// Setup connection
const URL = process.env.TENDERLY_API_KEY
const provider = new ethers.JsonRpcProvider(URL)



async function main() {
  const privateKey = await promptForKey()

  // Setup wallet
  const wallet = new ethers.Wallet(privateKey, provider)

  // Get balances
  const senderBalanceBefore = await provider.getBalance(wallet.address)
  const receiverBalanceBefore = await provider.getBalance(RECEIVER)

  // Log balances
  console.log(`Sender balance before: ${ethers.formatEther(senderBalanceBefore, 18)}`)
  console.log(`Receiver balance before: ${ethers.formatEther(receiverBalanceBefore, 18)}`)

  // Create transaction
  const tx = {
    to: RECEIVER,
    value: ethers.parseEther("80", 18)
  }
  const transaction = await wallet.sendTransaction(tx)

  // Wait transaction
  const receipt = await transaction.wait()

  // Log transaction
  console.log(`Transaction hash: ${receipt.transactionHash}`)

  // Get balances
  const senderBalanceAfter = await provider.getBalance(wallet.address)
  const receiverBalanceAfter = await provider.getBalance(RECEIVER)

  // Log balances
  console.log(`Sender balance after: ${ethers.formatEther(senderBalanceAfter, 18)}`)
  console.log(`Receiver balance after: ${ethers.formatEther(receiverBalanceAfter, 18)}`)
}

main().then().catch(error=>console.log(error))