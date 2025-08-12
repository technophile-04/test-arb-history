import { arbitrumSepolia } from "viem/chains";
import { GenericContractsDeclaration } from "~~/utils/scaffold-eth/contract";

/**
 * @example
 * const externalContracts = {
 *   1: {
 *     DAI: {
 *       address: "0x...",
 *       abi: [...],
 *     },
 *   },
 * } as const;
 */
const externalContracts = {
  [arbitrumSepolia.id]: {
    ArbAddressTableExample: {
      abi: [
        { inputs: [], stateMutability: "nonpayable", type: "constructor" },
        {
          anonymous: false,
          inputs: [
            { indexed: true, internalType: "address", name: "sender", type: "address" },
            { indexed: true, internalType: "address", name: "recipient", type: "address" },
            { indexed: false, internalType: "string", name: "message", type: "string" },
            { indexed: false, internalType: "uint256", name: "value", type: "uint256" },
          ],
          name: "MessageSent",
          type: "event",
        },
        {
          inputs: [{ internalType: "uint256", name: "_index", type: "uint256" }],
          name: "getAddressFromIndex",
          outputs: [{ internalType: "address", name: "", type: "address" }],
          stateMutability: "view",
          type: "function",
        },
        {
          inputs: [{ internalType: "address", name: "_address", type: "address" }],
          name: "getIndexFromAddress",
          outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
          stateMutability: "view",
          type: "function",
        },
        {
          inputs: [{ internalType: "address", name: "_address", type: "address" }],
          name: "registerAddress",
          outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
          stateMutability: "nonpayable",
          type: "function",
        },
        {
          inputs: [
            { internalType: "string", name: "_message", type: "string" },
            { internalType: "uint256", name: "_addressIndex", type: "uint256" },
          ],
          name: "sendMessageToAddress",
          outputs: [],
          stateMutability: "payable",
          type: "function",
        },
        {
          inputs: [{ internalType: "address", name: "", type: "address" }],
          name: "userBalances",
          outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
          stateMutability: "view",
          type: "function",
        },
        { inputs: [], name: "withdraw", outputs: [], stateMutability: "nonpayable", type: "function" },
        { stateMutability: "payable", type: "receive" },
      ],
      address: "0x0Ffc231703A637e80507a72F5395c2D16D29DC90",
    },
  },
} as const;

export default externalContracts satisfies GenericContractsDeclaration;
