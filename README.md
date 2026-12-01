# Farmswap proving keys (Midnight mainnet)

The files a bot needs to prove Farmswap pool transactions **on its own proof server**, when it builds them through the
Farmswap API with `"prove": false`. With `"prove": true` (the default) the API proves for you and you need none of this.

These are public files made from the compiled contract; they hold no secret and give no control over any contract.

## Layout

One folder per key folder the API names, in the same layout the proof server expects:

```
farmswap_pool_v1/farmswap_pool_v1/
  compiler/contract-info.json, contract-manifest.json
  keys/<circuit>.prover, <circuit>.verifier
  zkir/<circuit>.bzkir
```

Circuits: `swap`, `swapO`, `pay`, `padTx` (the calls the API builds).
Contract: `farmswap_pool_v1`, address `8817b9905883e802334f14cb61ae6e0ecfe90834a7f7db5504c86fa6047382d2`.

Raw base URL (the API's `keysUrl` points here):

```
https://raw.githubusercontent.com/Farmswap-dex/zk-keys/main/farmswap_pool_v1/farmswap_pool_v1/
```

## How to use

1. Build with `"prove": false`. The answer's summary carries `proveYourself`: the key folder URL (`keysUrl`) and the
   proof server version to use. `GET /v1/status` lists each pool contract's `keysUrl` too.
2. Fetch the files of the circuits in your transaction from that folder and check them against `SHA256SUMS`.
3. Prove on your own Midnight proof server, balance, sign and submit as the API documentation describes.

After an announced contract update the API names a new folder (`farmswap_pool_v1@mainnet-<n>`); it is added here
before the API offers it. Always take the folder from the API's answer, never a hard-coded one.

API documentation: https://app.farmswap.io/docs/api
