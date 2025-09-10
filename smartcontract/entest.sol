// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import "@ensdomains/ens-contracts/contracts/registry/ENS.sol";
import "@ensdomains/ens-contracts/contracts/resolvers/Resolver.sol";

contract TestENS {
    /// @dev ENS registry (same address on mainnet / Sepolia / Holesky)
    ENS public constant ens = ENS(0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e);

    /// @dev namehash("addr.reverse")
    bytes32 public constant ADDR_REVERSE_NODE =
        0x91d1777781884d03a6757a803996e38de2a42967fb37eeaca72729271025a9e2;

    /// @dev Returns the node hash for "{address}.addr.reverse"
    function reverseNode(address addr) public pure returns (bytes32) {
        return keccak256(abi.encodePacked(ADDR_REVERSE_NODE, sha3HexAddress(addr)));
    }

    /// @dev Get the reverse record (primary ENS name) for an address.
    /// Uses Resolver.sol; returns "" if missing to avoid reverts.
    function getReverseRecord(address addr) public view returns (string memory) {
        bytes32 node = reverseNode(addr);

        // 1) Get resolver address from registry
        address resolverAddr = ens.resolver(node);
        if (resolverAddr == address(0)) return ""; // no resolver set on this chain

        // 2) Cast to Resolver (from the imported abstract contract)
        Resolver resolver = Resolver(resolverAddr);

        // 3) Call name(bytes32). Use try/catch to avoid revert on non-implementations
        try resolver.name(node) returns (string memory n) {
            return n;
        } catch {
            return "";
        }
    }

    // -------------------------
    // Helpers for reverse label: keccak256(lowercase hex of address, no "0x")
    // -------------------------
    function sha3HexAddress(address account) internal pure returns (bytes32) {
        bytes memory buf = new bytes(40);
        uint160 a = uint160(account);
        for (uint256 i = 0; i < 20; i++) {
            uint8 b = uint8(a >> (8 * (19 - i)));
            buf[2 * i]     = _nibbleToHex(b >> 4);
            buf[2 * i + 1] = _nibbleToHex(b & 0x0f);
        }
        return keccak256(buf);
    }

    function _nibbleToHex(uint8 nib) private pure returns (bytes1) {
        // 0..9 -> '0'..'9' ; 10..15 -> 'a'..'f'
        return bytes1(nib + (nib < 10 ? 0x30 : 0x57));
    }
}
