"use client"
import { useEnsAddress, useEnsName, useEnsText } from 'wagmi'
import { arbitrum, base } from 'wagmi/chains'
//install Uncaught Error: No QueryClient set, use QueryClientProvider to set one
//npm install @tanstack/react-query
export default function Ens() {
    const { data: ensAddress } = useEnsAddress({
        name: 'mahima.shefi.eth', // The name to lookup
        chainId: 1, // The chain to start resolution on (Ethereum Mainnet or a testnet)
      })
      const { data: ensName } = useEnsName({
        address: !ensAddress ? undefined : ensAddress, // The address to lookup
        chainId: 1, // The chain to start resolution on (Ethereum Mainnet or a testnet)
      })

/* 
SLIP-0044 : Registered coin types for BIP-0044
Number:  SLIP-0044
Title:   Registered coin types for BIP-0044
Type:    Standard
Status:  Active
Authors: Pavol Rusnak <stick@satoshilabs.com>
         Marek Palatinus <slush@satoshilabs.com>
Created: 2014-07-09
Abstract
BIP-0044 defines a logical hierarchy for deterministic wallets. Level 2 of the hierarchy describes a coin type in use.

*/
     
const name = 'gregskril.eth'
 
const evmChainIdToCoinType = (chainId: number) => {
  return (0x80000000 | chainId) >>> 0
}
 
  // SLIP-0044 Coin Types (see ENSIP-9)
  const { data: bitcoinAddr } = useEnsAddress({ name, coinType : BigInt(0), chainId: 1 })
  const { data: solanaAddr } = useEnsAddress({
    name,
    coinType: BigInt(501), // Solana coin type
    chainId: 1,
  })
 
  // EVM Chain IDs (see ENSIP-11)
  const { data: baseAddr } = useEnsAddress({
    name,
    coinType: BigInt(evmChainIdToCoinType(base.id)),
    chainId: 1,
  })
  const { data: arbitrumAddr } = useEnsAddress({
    name,
    coinType: BigInt(evmChainIdToCoinType(arbitrum.id)),
    chainId: 1,
  })
  
  // Ethereum mainnet address
  const { data: ethereumAddr } = useEnsAddress({
    name,
    chainId: 1, // Ethereum mainnet
  })
  
  const { data } = useEnsText({
    name: "nick.eth",
    key: 'com.twitter',
  })
      return (
        <div className="p-4 space-y-2">
            <div className="font-bold">ENS Resolution for {name}:</div>
            <div>Ethereum: {ethereumAddr || 'No address found'}</div>
            <div>Base: {baseAddr || 'No address found'}</div>
            <div>Arbitrum: {arbitrumAddr || 'No address found'}</div>
            <div>Bitcoin: {bitcoinAddr || 'No address found'}</div>
            <div>Solana: {solanaAddr || 'No address found'}</div>
            <span>Twitter(nick.eth): {data}</span>

            <div className="mt-4">
                <div className="font-bold">Reverse lookup for {ensAddress}:</div>
                <div>{ensName || 'No ENS name found'}</div>
            </div>
        </div>
)}

