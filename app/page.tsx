"use client"

import { ethers } from "ethers"
import { useState, useEffect } from "react"

export default function Home() {

  const [walletAddress, setWalletAddress] = useState("")
  const [ethBalance, setEthBalance] = useState("")
  const [activity, setActivity] = useState<string[]>([])
  const [network, setNetwork] = useState("")

  // Auto-reconnect wallet if previously connected
  useEffect(() => {
    const checkConnection = async () => {
      if (typeof window !== "undefined" && (window as any).ethereum) {
        const provider = new ethers.BrowserProvider((window as any).ethereum)
        const accounts = await (window as any).ethereum.request({ method: "eth_accounts" })

        if (accounts.length > 0) {
          const signer = await provider.getSigner()
          const address = await signer.getAddress()
          const balance = await provider.getBalance(address)
          const formattedBalance = Number(ethers.formatEther(balance)).toFixed(4)
          const shortAddress = address.slice(0,6) + "..." + address.slice(-4)

          const networkInfo = await provider.getNetwork()
          setNetwork(networkInfo.name)

          setWalletAddress(shortAddress)
          setEthBalance(formattedBalance)
          setActivity([
            "Wallet auto-connected",
            "Balance fetched"
          ])
        }
      }
    }

    checkConnection()
  }, [])

  // Connect wallet manually
  async function connectWallet() {
    if (typeof window !== "undefined" && (window as any).ethereum) {

      const provider = new ethers.BrowserProvider((window as any).ethereum)

      await (window as any).ethereum.request({ method: "eth_requestAccounts" })

      const signer = await provider.getSigner()
      const address = await signer.getAddress()
      const balance = await provider.getBalance(address)
      const formattedBalance = Number(ethers.formatEther(balance)).toFixed(4)
      const shortAddress = address.slice(0,6) + "..." + address.slice(-4)

      const networkInfo = await provider.getNetwork()
      setNetwork(networkInfo.name)

      setWalletAddress(shortAddress)
      setEthBalance(formattedBalance)
      setActivity([
        "Wallet connected",
        "Balance fetched"
      ])
      
    } else {
      alert("Please install MetaMask")
    }
  }

  return (
    <main className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-8">
        Crypto Wallet Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">

        {/* Wallet Card */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold">Wallet</h2>

          {/* Wallet Address - clickable to copy */}
<p
  className="text-sm mt-2 break-all cursor-pointer select-all"
  title="Click to copy"
  onClick={() => navigator.clipboard.writeText(walletAddress)}
>
  {walletAddress || "Not connected"}
</p>

{walletAddress && network && (
  <p className="text-sm text-gray-500 mt-1">
    Network: {network}
  </p>
)}

{!walletAddress && (
  <button
    onClick={connectWallet}
    className="mt-4 bg-black text-white px-4 py-2 rounded-lg"
  >
    Connect Wallet
  </button>
)}

        </div>

        {/* ETH Balance Card */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold">ETH Balance</h2>
          <p className="text-2xl mt-2 font-bold">
            {ethBalance || "0.00"} ETH
          </p>
        </div>

        {/* Transactions / Activity Card */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold">Transactions</h2>
          <div className="mt-2 text-sm text-gray-600">
            {activity.length === 0 ? (
              <p>No transactions yet</p>
            ) : (
              activity.map((item, index) => (
                <p key={index}>{item}</p>
              ))
            )}
          </div>
        </div>

      </div>

    </main>
  )
}
