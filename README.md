# Farmswap contract files (Midnight mainnet)

What you need to call Farmswap's pool contract yourself: the **compiled contract** and the **proving keys**, one folder
per contract version. They hold no secret and give no control over any contract.

**Contract:** `farmswap_pool_v1`, address `8817b9905883e802334f14cb61ae6e0ecfe90834a7f7db5504c86fa6047382d2`
**Live version: 5** → [`farmswap_pool_v1/farmswap_pool_v1@mainnet-5`](farmswap_pool_v1/farmswap_pool_v1@mainnet-5)

## Get told about updates

We sometimes upgrade the contract in place: same address, new version. A new version's folder and a release are added
here **before** the upgrade happens. On GitHub choose **Watch → Custom → Releases** to be notified.

A build made with an older contract version can stop working after an upgrade, so check the live version before you
build. `GET https://api.farmswap.io/v1/dex/config`, field `launchContracts[]`:

- `version.counter`: the version now live (`"5"` = the folder `@mainnet-5`). If you do not have it, stop and update.
- `next`: upgrades that are announced but not live yet.

## Folders

```
farmswap_pool_v1/farmswap_pool_v1@mainnet-<version>/
  contract/index.js, index.d.ts                the compiled contract (compact-runtime 0.21.0)
  compiler/contract-info.json, contract-manifest.json
  keys/<circuit>.prover, <circuit>.verifier
  zkir/<circuit>.bzkir
```

Circuits with keys here: `swap`, `swapO` (a swap whose fee comes out of the output), `pay`, `padTx`.
The folder `farmswap_pool_v1/farmswap_pool_v1` (no version in its name) is the first version. It stays because older
links point to it; its keys for these four circuits are the same as version 5's.

Check every file against `SHA256SUMS` before you use it.

## Good to know when you swap

- **Payouts.** A swap books its output as a credit, and `pay` pays it out. Send `pay` in the same transaction. If the
  swap lands without it, Farmswap's payout service normally pays the unshielded credit a moment later, whichever site
  the swap came from. That is best effort: offer your users a way to call `pay` too. Anyone may call it; the money always
  goes to the owner the swap recorded. Credits: `GET https://api.farmswap.io/v1/credits` (`status: "paid"` = done).
- **Pauses** are in the contract and stop swaps from every site: `launchContracts[].config.halt.noTrade` in
  `/v1/dex/config` (all pools) and `flags.noTrade` in `/v1/pools` (one pool).
- **Fees.** Your wallet pays the network fee in DUST. The pool fee and the protocol fee apply as usual.
- Test with a small amount first.

## Proving with these keys

Fetch the files of the circuits in your transaction and prove on your own Midnight proof server, then balance, sign and
submit. If you build through the Farmswap API with `"prove": false`, take the key folder from the API's answer
(`proveYourself`), never a hard-coded one.

Raw base URL: `https://raw.githubusercontent.com/Farmswap-dex/zk-keys/main/farmswap_pool_v1/`

API documentation: https://api.farmswap.io/v1/docs.md

## Use

You may use these files to build, prove and send transactions to Farmswap's contracts, also in your own website, app or
bot, free of charge. You may not use them to deploy a copy of the contracts or a contract derived from them. The files are
provided as they are, without any warranty; you use them at your own risk.
