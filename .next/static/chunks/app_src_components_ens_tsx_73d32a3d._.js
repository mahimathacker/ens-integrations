(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/src/components/ens.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Ens
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/wagmi/dist/esm/hooks/useEnsAddress.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsName$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/wagmi/dist/esm/hooks/useEnsName.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/wagmi/dist/esm/hooks/useEnsText.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$viem$2f$_esm$2f$chains$2f$definitions$2f$arbitrum$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/viem/_esm/chains/definitions/arbitrum.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$viem$2f$_esm$2f$chains$2f$definitions$2f$base$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/viem/_esm/chains/definitions/base.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function Ens() {
    _s();
    const { data: ensAddress } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsAddress"])({
        name: 'mahima.shefi.eth',
        chainId: 1
    });
    const { data: ensName } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsName$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsName"])({
        address: !ensAddress ? undefined : ensAddress,
        chainId: 1
    });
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

*/ const name = 'gregskril.eth';
    const evmChainIdToCoinType = (chainId)=>{
        return (0x80000000 | chainId) >>> 0;
    };
    // SLIP-0044 Coin Types (see ENSIP-9)
    const { data: bitcoinAddr } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsAddress"])({
        name,
        coinType: BigInt(0),
        chainId: 1
    });
    const { data: solanaAddr } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsAddress"])({
        name,
        coinType: BigInt(501),
        chainId: 1
    });
    // EVM Chain IDs (see ENSIP-11)
    const { data: baseAddr } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsAddress"])({
        name,
        coinType: BigInt(evmChainIdToCoinType(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$viem$2f$_esm$2f$chains$2f$definitions$2f$base$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["base"].id)),
        chainId: 1
    });
    const { data: arbitrumAddr } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsAddress"])({
        name,
        coinType: BigInt(evmChainIdToCoinType(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$viem$2f$_esm$2f$chains$2f$definitions$2f$arbitrum$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arbitrum"].id)),
        chainId: 1
    });
    // Ethereum mainnet address
    const { data: ethereumAddr } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsAddress"])({
        name,
        chainId: 1
    });
    const { data } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsText"])({
        name: "nick.eth",
        key: 'com.twitter'
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-4 space-y-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "font-bold",
                children: [
                    "ENS Resolution for ",
                    name,
                    ":"
                ]
            }, void 0, true, {
                fileName: "[project]/app/src/components/ens.tsx",
                lineNumber: 68,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    "Ethereum: ",
                    ethereumAddr || 'No address found'
                ]
            }, void 0, true, {
                fileName: "[project]/app/src/components/ens.tsx",
                lineNumber: 69,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    "Base: ",
                    baseAddr || 'No address found'
                ]
            }, void 0, true, {
                fileName: "[project]/app/src/components/ens.tsx",
                lineNumber: 70,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    "Arbitrum: ",
                    arbitrumAddr || 'No address found'
                ]
            }, void 0, true, {
                fileName: "[project]/app/src/components/ens.tsx",
                lineNumber: 71,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    "Bitcoin: ",
                    bitcoinAddr || 'No address found'
                ]
            }, void 0, true, {
                fileName: "[project]/app/src/components/ens.tsx",
                lineNumber: 72,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    "Solana: ",
                    solanaAddr || 'No address found'
                ]
            }, void 0, true, {
                fileName: "[project]/app/src/components/ens.tsx",
                lineNumber: 73,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    "Twitter(nick.eth): ",
                    data
                ]
            }, void 0, true, {
                fileName: "[project]/app/src/components/ens.tsx",
                lineNumber: 74,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "font-bold",
                        children: [
                            "Reverse lookup for ",
                            ensAddress,
                            ":"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/src/components/ens.tsx",
                        lineNumber: 77,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: ensName || 'No ENS name found'
                    }, void 0, false, {
                        fileName: "[project]/app/src/components/ens.tsx",
                        lineNumber: 78,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/src/components/ens.tsx",
                lineNumber: 76,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/src/components/ens.tsx",
        lineNumber: 67,
        columnNumber: 9
    }, this);
}
_s(Ens, "Pq14vDC5liipFviiRd4eZSUK9XM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsAddress"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsName$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsName"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsAddress"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsAddress"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsAddress"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsAddress"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsAddress"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$wagmi$2f$dist$2f$esm$2f$hooks$2f$useEnsText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnsText"]
    ];
});
_c = Ens;
var _c;
__turbopack_context__.k.register(_c, "Ens");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_src_components_ens_tsx_73d32a3d._.js.map