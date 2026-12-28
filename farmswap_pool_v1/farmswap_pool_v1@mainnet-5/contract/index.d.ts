import type * as __compactRuntime from '@midnight-ntwrk/compact-runtime';

export type Config = { withdrawPauseMax: bigint; unclaimedAfter: bigint };

export type PoolCfg = { creationFee: bigint;
                        feeColor: Uint8Array;
                        protoBps: bigint;
                        fillBps: bigint;
                        minAmount: bigint;
                        maxLife: bigint;
                        spare: bigint
                      };

export type Halt = { noTrade: boolean; noDeposit: boolean; noPlace: boolean };

export type WPause = { noWithdrawUntil: bigint; lastEnd: bigint };

export type Quotes = { n: bigint; c: Uint8Array[] };

export type Tiers = { n: bigint; v: bigint[] };

export type Keys = { admin: Uint8Array;
                     guardian: Uint8Array;
                     quotes: Quotes;
                     tiers: Tiers
                   };

export type Pool = { colorX: Uint8Array;
                     colorY: Uint8Array;
                     feeBps: bigint;
                     protoBps: bigint;
                     minX: bigint;
                     minY: bigint;
                     noTrade: boolean;
                     noDeposit: boolean;
                     feeSide: bigint;
                     spare: bigint
                   };

export type Pend = { pool: Uint8Array;
                     colour: Uint8Array;
                     owner: Uint8Array;
                     fp: Uint8Array;
                     kind: bigint;
                     until: bigint
                   };

export type Order = { pool: Uint8Array;
                      xToY: boolean;
                      amountIn: bigint;
                      left: bigint;
                      minOut: bigint;
                      expiry: bigint;
                      owner: Uint8Array;
                      fp: Uint8Array;
                      kind: bigint;
                      fillBps: bigint;
                      spare: bigint
                    };

export type Flags = { noTrade: boolean; noDeposit: boolean; noPlace: boolean };

export type PoolKey = { tag: Uint8Array;
                        colorX: Uint8Array;
                        colorY: Uint8Array;
                        feeBps: bigint
                      };

export type Witnesses<PS> = {
}

export type ImpureCircuits<PS> = {
  createPool(context: __compactRuntime.CircuitContext<PS>,
             colorX_0: Uint8Array,
             colorY_0: Uint8Array,
             feeBps_0: bigint,
             amtX_0: bigint,
             amtY_0: bigint,
             shares0_0: bigint,
             lockAll_0: boolean,
             lpTo_0: { bytes: Uint8Array },
             minX_0: bigint,
             minY_0: bigint): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  addLiquidity(context: __compactRuntime.CircuitContext<PS>,
               poolId_0: Uint8Array,
               amtX_0: bigint,
               amtY_0: bigint,
               shares_0: bigint,
               xHi_0: bigint,
               yHi_0: bigint,
               sLo_0: bigint,
               deadline_0: bigint,
               lock_0: boolean,
               lpTo_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  removeLiquidity(context: __compactRuntime.CircuitContext<PS>,
                  poolId_0: Uint8Array,
                  shares_0: bigint,
                  amtX_0: bigint,
                  amtY_0: bigint,
                  xLo_0: bigint,
                  yLo_0: bigint,
                  sHi_0: bigint,
                  deadline_0: bigint,
                  recipient_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  lockLiquidity(context: __compactRuntime.CircuitContext<PS>,
                poolId_0: Uint8Array,
                shares_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  swap(context: __compactRuntime.CircuitContext<PS>,
       poolId_0: Uint8Array,
       xToY_0: boolean,
       amountIn_0: bigint,
       protoFee_0: bigint,
       net_0: bigint,
       minOut_0: bigint,
       deadline_0: bigint,
       kind_0: bigint,
       owner_0: Uint8Array,
       fp_0: Uint8Array,
       nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  swapO(context: __compactRuntime.CircuitContext<PS>,
        poolId_0: Uint8Array,
        xToY_0: boolean,
        amountIn_0: bigint,
        protoFee_0: bigint,
        net_0: bigint,
        minOut_0: bigint,
        deadline_0: bigint,
        kind_0: bigint,
        owner_0: Uint8Array,
        fp_0: Uint8Array,
        nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  swapS(context: __compactRuntime.CircuitContext<PS>,
        poolId_0: Uint8Array,
        xToY_0: boolean,
        coinIn_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
        protoFee_0: bigint,
        net_0: bigint,
        minOut_0: bigint,
        deadline_0: bigint,
        kind_0: bigint,
        owner_0: Uint8Array,
        fp_0: Uint8Array,
        nonce_0: Uint8Array,
        sh_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  swapSO(context: __compactRuntime.CircuitContext<PS>,
         poolId_0: Uint8Array,
         xToY_0: boolean,
         coinIn_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
         protoFee_0: bigint,
         net_0: bigint,
         minOut_0: bigint,
         deadline_0: bigint,
         kind_0: bigint,
         owner_0: Uint8Array,
         fp_0: Uint8Array,
         nonce_0: Uint8Array,
         sh_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  pay(context: __compactRuntime.CircuitContext<PS>,
      key_0: Uint8Array,
      amount_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  payBatch4(context: __compactRuntime.CircuitContext<PS>,
            keys4_0: Uint8Array[],
            amounts_0: bigint[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  payBatch16(context: __compactRuntime.CircuitContext<PS>,
             keys16_0: Uint8Array[],
             amounts_0: bigint[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  payBatch32(context: __compactRuntime.CircuitContext<PS>,
             keys32_0: Uint8Array[],
             amounts_0: bigint[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  payFp(context: __compactRuntime.CircuitContext<PS>,
        key_0: Uint8Array,
        amount_0: bigint,
        pk_0: { bytes: Uint8Array },
        secret_0: Uint8Array,
        sh_0: { bytes: Uint8Array },
        sha_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  claimT(context: __compactRuntime.CircuitContext<PS>,
         key_0: Uint8Array,
         amount_0: bigint,
         tok_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
         t_0: Uint8Array,
         pk_0: { bytes: Uint8Array },
         sh_0: { bytes: Uint8Array },
         sha_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  padTx(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, []>>;
  place(context: __compactRuntime.CircuitContext<PS>,
        poolId_0: Uint8Array,
        xToY_0: boolean,
        amountIn_0: bigint,
        minOut_0: bigint,
        expiry_0: bigint,
        kind_0: bigint,
        owner_0: Uint8Array,
        fp_0: Uint8Array,
        nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  placeS(context: __compactRuntime.CircuitContext<PS>,
         poolId_0: Uint8Array,
         xToY_0: boolean,
         coinIn_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
         minOut_0: bigint,
         expiry_0: bigint,
         kind_0: bigint,
         owner_0: Uint8Array,
         fp_0: Uint8Array,
         nonce_0: Uint8Array,
         sh_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  trigger(context: __compactRuntime.CircuitContext<PS>,
          orderId_0: Uint8Array,
          licenceSecret_0: Uint8Array,
          fee_0: bigint,
          net_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  triggerO(context: __compactRuntime.CircuitContext<PS>,
           orderId_0: Uint8Array,
           licenceSecret_0: Uint8Array,
           fee_0: bigint,
           net_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  cancel(context: __compactRuntime.CircuitContext<PS>,
         orderId_0: Uint8Array,
         nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  cancelT(context: __compactRuntime.CircuitContext<PS>,
          orderId_0: Uint8Array,
          tok_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
          t_0: Uint8Array,
          pk_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  expire(context: __compactRuntime.CircuitContext<PS>, orderId_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  sweep(context: __compactRuntime.CircuitContext<PS>,
        key_0: Uint8Array,
        isOrder_0: boolean,
        amount_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  pause(context: __compactRuntime.CircuitContext<PS>,
        secret_0: Uint8Array,
        trade_0: boolean,
        deposit_0: boolean,
        placing_0: boolean,
        withdrawUntil_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  pausePool(context: __compactRuntime.CircuitContext<PS>,
            secret_0: Uint8Array,
            poolId_0: Uint8Array,
            trade_0: boolean,
            deposit_0: boolean): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setFlags(context: __compactRuntime.CircuitContext<PS>,
           adminSecret_0: Uint8Array,
           poolId_0: Uint8Array,
           expected_0: Flags,
           next_0: Flags,
           openWithdrawals_0: boolean,
           deadline_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setKeys(context: __compactRuntime.CircuitContext<PS>,
          adminSecret_0: Uint8Array,
          which_0: bigint,
          newSecret_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setLicence(context: __compactRuntime.CircuitContext<PS>,
             adminSecret_0: Uint8Array,
             slot_0: bigint,
             key_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setPoolCfg(context: __compactRuntime.CircuitContext<PS>,
             adminSecret_0: Uint8Array,
             creationFee_0: bigint,
             feeColor_0: Uint8Array,
             protoBps_0: bigint,
             fillBps_0: bigint,
             minAmount_0: bigint,
             maxLife_0: bigint,
             to_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setPoolMin(context: __compactRuntime.CircuitContext<PS>,
             adminSecret_0: Uint8Array,
             poolId_0: Uint8Array,
             minX_0: bigint,
             minY_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  withdrawFees(context: __compactRuntime.CircuitContext<PS>,
               adminSecret_0: Uint8Array,
               count_0: bigint,
               colour_0: Uint8Array,
               amount_0: bigint,
               to_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setQuotes(context: __compactRuntime.CircuitContext<PS>,
            adminSecret_0: Uint8Array,
            count_0: bigint,
            list_0: Uint8Array[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setTiers(context: __compactRuntime.CircuitContext<PS>,
           adminSecret_0: Uint8Array,
           count_0: bigint,
           list_0: bigint[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setFeeSide(context: __compactRuntime.CircuitContext<PS>,
             adminSecret_0: Uint8Array,
             poolId_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  withdrawUnclaimed(context: __compactRuntime.CircuitContext<PS>,
                    adminSecret_0: Uint8Array,
                    colour_0: Uint8Array,
                    amount_0: bigint,
                    to_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  seed(context: __compactRuntime.CircuitContext<PS>,
       adminSecret_0: Uint8Array,
       which_0: bigint,
       poolId_0: Uint8Array,
       start_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  createPoolNs(context: __compactRuntime.CircuitContext<PS>,
               colorX_0: Uint8Array,
               colorY_0: Uint8Array,
               feeBps_0: bigint,
               amtX_0: bigint,
               amtY_0: bigint,
               shares0_0: bigint,
               lockAll_0: boolean,
               lpTo_0: { bytes: Uint8Array },
               minX_0: bigint,
               minY_0: bigint): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  allowCreator(context: __compactRuntime.CircuitContext<PS>,
               adminSecret_0: Uint8Array,
               kind_0: bigint,
               creator_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  revokeCreator(context: __compactRuntime.CircuitContext<PS>,
                adminSecret_0: Uint8Array,
                kind_0: bigint,
                creator_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  revokeCreatorKey(context: __compactRuntime.CircuitContext<PS>,
                   adminSecret_0: Uint8Array,
                   key_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  triggerAt(context: __compactRuntime.CircuitContext<PS>,
            orderId_0: Uint8Array,
            poolId_0: Uint8Array,
            licenceSecret_0: Uint8Array,
            fee_0: bigint,
            net_0: bigint,
            atLeast_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  triggerOAt(context: __compactRuntime.CircuitContext<PS>,
             orderId_0: Uint8Array,
             poolId_0: Uint8Array,
             licenceSecret_0: Uint8Array,
             fee_0: bigint,
             net_0: bigint,
             atLeast_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
}

export type ProvableCircuits<PS> = {
  createPool(context: __compactRuntime.CircuitContext<PS>,
             colorX_0: Uint8Array,
             colorY_0: Uint8Array,
             feeBps_0: bigint,
             amtX_0: bigint,
             amtY_0: bigint,
             shares0_0: bigint,
             lockAll_0: boolean,
             lpTo_0: { bytes: Uint8Array },
             minX_0: bigint,
             minY_0: bigint): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  addLiquidity(context: __compactRuntime.CircuitContext<PS>,
               poolId_0: Uint8Array,
               amtX_0: bigint,
               amtY_0: bigint,
               shares_0: bigint,
               xHi_0: bigint,
               yHi_0: bigint,
               sLo_0: bigint,
               deadline_0: bigint,
               lock_0: boolean,
               lpTo_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  removeLiquidity(context: __compactRuntime.CircuitContext<PS>,
                  poolId_0: Uint8Array,
                  shares_0: bigint,
                  amtX_0: bigint,
                  amtY_0: bigint,
                  xLo_0: bigint,
                  yLo_0: bigint,
                  sHi_0: bigint,
                  deadline_0: bigint,
                  recipient_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  lockLiquidity(context: __compactRuntime.CircuitContext<PS>,
                poolId_0: Uint8Array,
                shares_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  swap(context: __compactRuntime.CircuitContext<PS>,
       poolId_0: Uint8Array,
       xToY_0: boolean,
       amountIn_0: bigint,
       protoFee_0: bigint,
       net_0: bigint,
       minOut_0: bigint,
       deadline_0: bigint,
       kind_0: bigint,
       owner_0: Uint8Array,
       fp_0: Uint8Array,
       nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  swapO(context: __compactRuntime.CircuitContext<PS>,
        poolId_0: Uint8Array,
        xToY_0: boolean,
        amountIn_0: bigint,
        protoFee_0: bigint,
        net_0: bigint,
        minOut_0: bigint,
        deadline_0: bigint,
        kind_0: bigint,
        owner_0: Uint8Array,
        fp_0: Uint8Array,
        nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  swapS(context: __compactRuntime.CircuitContext<PS>,
        poolId_0: Uint8Array,
        xToY_0: boolean,
        coinIn_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
        protoFee_0: bigint,
        net_0: bigint,
        minOut_0: bigint,
        deadline_0: bigint,
        kind_0: bigint,
        owner_0: Uint8Array,
        fp_0: Uint8Array,
        nonce_0: Uint8Array,
        sh_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  swapSO(context: __compactRuntime.CircuitContext<PS>,
         poolId_0: Uint8Array,
         xToY_0: boolean,
         coinIn_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
         protoFee_0: bigint,
         net_0: bigint,
         minOut_0: bigint,
         deadline_0: bigint,
         kind_0: bigint,
         owner_0: Uint8Array,
         fp_0: Uint8Array,
         nonce_0: Uint8Array,
         sh_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  pay(context: __compactRuntime.CircuitContext<PS>,
      key_0: Uint8Array,
      amount_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  payBatch4(context: __compactRuntime.CircuitContext<PS>,
            keys4_0: Uint8Array[],
            amounts_0: bigint[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  payBatch16(context: __compactRuntime.CircuitContext<PS>,
             keys16_0: Uint8Array[],
             amounts_0: bigint[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  payBatch32(context: __compactRuntime.CircuitContext<PS>,
             keys32_0: Uint8Array[],
             amounts_0: bigint[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  payFp(context: __compactRuntime.CircuitContext<PS>,
        key_0: Uint8Array,
        amount_0: bigint,
        pk_0: { bytes: Uint8Array },
        secret_0: Uint8Array,
        sh_0: { bytes: Uint8Array },
        sha_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  claimT(context: __compactRuntime.CircuitContext<PS>,
         key_0: Uint8Array,
         amount_0: bigint,
         tok_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
         t_0: Uint8Array,
         pk_0: { bytes: Uint8Array },
         sh_0: { bytes: Uint8Array },
         sha_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  padTx(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, []>>;
  place(context: __compactRuntime.CircuitContext<PS>,
        poolId_0: Uint8Array,
        xToY_0: boolean,
        amountIn_0: bigint,
        minOut_0: bigint,
        expiry_0: bigint,
        kind_0: bigint,
        owner_0: Uint8Array,
        fp_0: Uint8Array,
        nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  placeS(context: __compactRuntime.CircuitContext<PS>,
         poolId_0: Uint8Array,
         xToY_0: boolean,
         coinIn_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
         minOut_0: bigint,
         expiry_0: bigint,
         kind_0: bigint,
         owner_0: Uint8Array,
         fp_0: Uint8Array,
         nonce_0: Uint8Array,
         sh_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  trigger(context: __compactRuntime.CircuitContext<PS>,
          orderId_0: Uint8Array,
          licenceSecret_0: Uint8Array,
          fee_0: bigint,
          net_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  triggerO(context: __compactRuntime.CircuitContext<PS>,
           orderId_0: Uint8Array,
           licenceSecret_0: Uint8Array,
           fee_0: bigint,
           net_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  cancel(context: __compactRuntime.CircuitContext<PS>,
         orderId_0: Uint8Array,
         nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  cancelT(context: __compactRuntime.CircuitContext<PS>,
          orderId_0: Uint8Array,
          tok_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
          t_0: Uint8Array,
          pk_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  expire(context: __compactRuntime.CircuitContext<PS>, orderId_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  sweep(context: __compactRuntime.CircuitContext<PS>,
        key_0: Uint8Array,
        isOrder_0: boolean,
        amount_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  pause(context: __compactRuntime.CircuitContext<PS>,
        secret_0: Uint8Array,
        trade_0: boolean,
        deposit_0: boolean,
        placing_0: boolean,
        withdrawUntil_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  pausePool(context: __compactRuntime.CircuitContext<PS>,
            secret_0: Uint8Array,
            poolId_0: Uint8Array,
            trade_0: boolean,
            deposit_0: boolean): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setFlags(context: __compactRuntime.CircuitContext<PS>,
           adminSecret_0: Uint8Array,
           poolId_0: Uint8Array,
           expected_0: Flags,
           next_0: Flags,
           openWithdrawals_0: boolean,
           deadline_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setKeys(context: __compactRuntime.CircuitContext<PS>,
          adminSecret_0: Uint8Array,
          which_0: bigint,
          newSecret_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setLicence(context: __compactRuntime.CircuitContext<PS>,
             adminSecret_0: Uint8Array,
             slot_0: bigint,
             key_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setPoolCfg(context: __compactRuntime.CircuitContext<PS>,
             adminSecret_0: Uint8Array,
             creationFee_0: bigint,
             feeColor_0: Uint8Array,
             protoBps_0: bigint,
             fillBps_0: bigint,
             minAmount_0: bigint,
             maxLife_0: bigint,
             to_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setPoolMin(context: __compactRuntime.CircuitContext<PS>,
             adminSecret_0: Uint8Array,
             poolId_0: Uint8Array,
             minX_0: bigint,
             minY_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  withdrawFees(context: __compactRuntime.CircuitContext<PS>,
               adminSecret_0: Uint8Array,
               count_0: bigint,
               colour_0: Uint8Array,
               amount_0: bigint,
               to_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setQuotes(context: __compactRuntime.CircuitContext<PS>,
            adminSecret_0: Uint8Array,
            count_0: bigint,
            list_0: Uint8Array[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setTiers(context: __compactRuntime.CircuitContext<PS>,
           adminSecret_0: Uint8Array,
           count_0: bigint,
           list_0: bigint[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setFeeSide(context: __compactRuntime.CircuitContext<PS>,
             adminSecret_0: Uint8Array,
             poolId_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  withdrawUnclaimed(context: __compactRuntime.CircuitContext<PS>,
                    adminSecret_0: Uint8Array,
                    colour_0: Uint8Array,
                    amount_0: bigint,
                    to_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  seed(context: __compactRuntime.CircuitContext<PS>,
       adminSecret_0: Uint8Array,
       which_0: bigint,
       poolId_0: Uint8Array,
       start_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  createPoolNs(context: __compactRuntime.CircuitContext<PS>,
               colorX_0: Uint8Array,
               colorY_0: Uint8Array,
               feeBps_0: bigint,
               amtX_0: bigint,
               amtY_0: bigint,
               shares0_0: bigint,
               lockAll_0: boolean,
               lpTo_0: { bytes: Uint8Array },
               minX_0: bigint,
               minY_0: bigint): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  allowCreator(context: __compactRuntime.CircuitContext<PS>,
               adminSecret_0: Uint8Array,
               kind_0: bigint,
               creator_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  revokeCreator(context: __compactRuntime.CircuitContext<PS>,
                adminSecret_0: Uint8Array,
                kind_0: bigint,
                creator_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  revokeCreatorKey(context: __compactRuntime.CircuitContext<PS>,
                   adminSecret_0: Uint8Array,
                   key_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  triggerAt(context: __compactRuntime.CircuitContext<PS>,
            orderId_0: Uint8Array,
            poolId_0: Uint8Array,
            licenceSecret_0: Uint8Array,
            fee_0: bigint,
            net_0: bigint,
            atLeast_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  triggerOAt(context: __compactRuntime.CircuitContext<PS>,
             orderId_0: Uint8Array,
             poolId_0: Uint8Array,
             licenceSecret_0: Uint8Array,
             fee_0: bigint,
             net_0: bigint,
             atLeast_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
}

export type PureCircuits = {
  minUnclaimedAfter(): bigint;
  reserveLimit(): bigint;
  minAmountCap(): bigint;
  kX(): Uint8Array;
  kY(): Uint8Array;
  kS(): Uint8Array;
  kFees(): Uint8Array;
  maxFeeBps(): bigint;
  feeSideOf(q_0: Quotes, cx_0: Uint8Array, cy_0: Uint8Array): bigint;
  h3(tag_0: Uint8Array, a_0: Uint8Array, b_0: Uint8Array): Uint8Array;
  adminKeyOf(secret_0: Uint8Array): Uint8Array;
  guardianKeyOf(secret_0: Uint8Array): Uint8Array;
  licenceKeyOf(secret_0: Uint8Array): Uint8Array;
  cpoolOf(poolId_0: Uint8Array): Uint8Array;
  swapKeyOf(pool_0: Uint8Array, owner_0: Uint8Array, nonce_0: Uint8Array): Uint8Array;
  orderIdOf(pool_0: Uint8Array, owner_0: Uint8Array, nonce_0: Uint8Array): Uint8Array;
  fpOf(pk_0: { bytes: Uint8Array }, secret_0: Uint8Array): Uint8Array;
  fpShOf(sha_0: { bytes: Uint8Array },
         pk_0: { bytes: Uint8Array },
         secret_0: Uint8Array): Uint8Array;
  outNonceOf(secret_0: Uint8Array, key_0: Uint8Array, until_0: bigint): Uint8Array;
  maxSwapLife(): bigint;
  ownerOf(colour_0: Uint8Array, secret_0: Uint8Array): Uint8Array;
  seedKeyOf(scope_0: Uint8Array, i_0: bigint): Uint8Array;
  poolIdOf(colorX_0: Uint8Array, colorY_0: Uint8Array, feeBps_0: bigint): Uint8Array;
  tierOk(t_0: Tiers, fee_0: bigint): boolean;
  tiersOk(n_0: bigint, v_0: bigint[]): boolean;
  lpDomainOf(pool_0: Uint8Array): Uint8Array;
  colKeyOf(poolId_0: Uint8Array, side_0: bigint): Uint8Array;
  kLocked(): Uint8Array;
  nsPoolIdOf(colorX_0: Uint8Array,
             colorY_0: Uint8Array,
             feeBps_0: bigint,
             kind_0: bigint,
             creator_0: Uint8Array): Uint8Array;
  creatorKeyOf(kind_0: bigint, creator_0: Uint8Array): Uint8Array;
  allowedMark(): Uint8Array;
}

export type Circuits<PS> = {
  minUnclaimedAfter(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, bigint>>;
  reserveLimit(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, bigint>>;
  minAmountCap(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, bigint>>;
  kX(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  kY(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  kS(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  kFees(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  maxFeeBps(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, bigint>>;
  feeSideOf(context: __compactRuntime.CircuitContext<PS>,
            q_0: Quotes,
            cx_0: Uint8Array,
            cy_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, bigint>>;
  h3(context: __compactRuntime.CircuitContext<PS>,
     tag_0: Uint8Array,
     a_0: Uint8Array,
     b_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  adminKeyOf(context: __compactRuntime.CircuitContext<PS>, secret_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  guardianKeyOf(context: __compactRuntime.CircuitContext<PS>,
                secret_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  licenceKeyOf(context: __compactRuntime.CircuitContext<PS>,
               secret_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  cpoolOf(context: __compactRuntime.CircuitContext<PS>, poolId_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  swapKeyOf(context: __compactRuntime.CircuitContext<PS>,
            pool_0: Uint8Array,
            owner_0: Uint8Array,
            nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  orderIdOf(context: __compactRuntime.CircuitContext<PS>,
            pool_0: Uint8Array,
            owner_0: Uint8Array,
            nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  fpOf(context: __compactRuntime.CircuitContext<PS>,
       pk_0: { bytes: Uint8Array },
       secret_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  fpShOf(context: __compactRuntime.CircuitContext<PS>,
         sha_0: { bytes: Uint8Array },
         pk_0: { bytes: Uint8Array },
         secret_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  outNonceOf(context: __compactRuntime.CircuitContext<PS>,
             secret_0: Uint8Array,
             key_0: Uint8Array,
             until_0: bigint): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  maxSwapLife(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, bigint>>;
  ownerOf(context: __compactRuntime.CircuitContext<PS>,
          colour_0: Uint8Array,
          secret_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  seedKeyOf(context: __compactRuntime.CircuitContext<PS>,
            scope_0: Uint8Array,
            i_0: bigint): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  poolIdOf(context: __compactRuntime.CircuitContext<PS>,
           colorX_0: Uint8Array,
           colorY_0: Uint8Array,
           feeBps_0: bigint): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  tierOk(context: __compactRuntime.CircuitContext<PS>, t_0: Tiers, fee_0: bigint): Promise<__compactRuntime.CircuitResults<PS, boolean>>;
  tiersOk(context: __compactRuntime.CircuitContext<PS>,
          n_0: bigint,
          v_0: bigint[]): Promise<__compactRuntime.CircuitResults<PS, boolean>>;
  lpDomainOf(context: __compactRuntime.CircuitContext<PS>, pool_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  colKeyOf(context: __compactRuntime.CircuitContext<PS>,
           poolId_0: Uint8Array,
           side_0: bigint): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  kLocked(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  createPool(context: __compactRuntime.CircuitContext<PS>,
             colorX_0: Uint8Array,
             colorY_0: Uint8Array,
             feeBps_0: bigint,
             amtX_0: bigint,
             amtY_0: bigint,
             shares0_0: bigint,
             lockAll_0: boolean,
             lpTo_0: { bytes: Uint8Array },
             minX_0: bigint,
             minY_0: bigint): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  addLiquidity(context: __compactRuntime.CircuitContext<PS>,
               poolId_0: Uint8Array,
               amtX_0: bigint,
               amtY_0: bigint,
               shares_0: bigint,
               xHi_0: bigint,
               yHi_0: bigint,
               sLo_0: bigint,
               deadline_0: bigint,
               lock_0: boolean,
               lpTo_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  removeLiquidity(context: __compactRuntime.CircuitContext<PS>,
                  poolId_0: Uint8Array,
                  shares_0: bigint,
                  amtX_0: bigint,
                  amtY_0: bigint,
                  xLo_0: bigint,
                  yLo_0: bigint,
                  sHi_0: bigint,
                  deadline_0: bigint,
                  recipient_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  lockLiquidity(context: __compactRuntime.CircuitContext<PS>,
                poolId_0: Uint8Array,
                shares_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  swap(context: __compactRuntime.CircuitContext<PS>,
       poolId_0: Uint8Array,
       xToY_0: boolean,
       amountIn_0: bigint,
       protoFee_0: bigint,
       net_0: bigint,
       minOut_0: bigint,
       deadline_0: bigint,
       kind_0: bigint,
       owner_0: Uint8Array,
       fp_0: Uint8Array,
       nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  swapO(context: __compactRuntime.CircuitContext<PS>,
        poolId_0: Uint8Array,
        xToY_0: boolean,
        amountIn_0: bigint,
        protoFee_0: bigint,
        net_0: bigint,
        minOut_0: bigint,
        deadline_0: bigint,
        kind_0: bigint,
        owner_0: Uint8Array,
        fp_0: Uint8Array,
        nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  swapS(context: __compactRuntime.CircuitContext<PS>,
        poolId_0: Uint8Array,
        xToY_0: boolean,
        coinIn_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
        protoFee_0: bigint,
        net_0: bigint,
        minOut_0: bigint,
        deadline_0: bigint,
        kind_0: bigint,
        owner_0: Uint8Array,
        fp_0: Uint8Array,
        nonce_0: Uint8Array,
        sh_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  swapSO(context: __compactRuntime.CircuitContext<PS>,
         poolId_0: Uint8Array,
         xToY_0: boolean,
         coinIn_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
         protoFee_0: bigint,
         net_0: bigint,
         minOut_0: bigint,
         deadline_0: bigint,
         kind_0: bigint,
         owner_0: Uint8Array,
         fp_0: Uint8Array,
         nonce_0: Uint8Array,
         sh_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  pay(context: __compactRuntime.CircuitContext<PS>,
      key_0: Uint8Array,
      amount_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  payBatch4(context: __compactRuntime.CircuitContext<PS>,
            keys4_0: Uint8Array[],
            amounts_0: bigint[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  payBatch16(context: __compactRuntime.CircuitContext<PS>,
             keys16_0: Uint8Array[],
             amounts_0: bigint[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  payBatch32(context: __compactRuntime.CircuitContext<PS>,
             keys32_0: Uint8Array[],
             amounts_0: bigint[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  payFp(context: __compactRuntime.CircuitContext<PS>,
        key_0: Uint8Array,
        amount_0: bigint,
        pk_0: { bytes: Uint8Array },
        secret_0: Uint8Array,
        sh_0: { bytes: Uint8Array },
        sha_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  claimT(context: __compactRuntime.CircuitContext<PS>,
         key_0: Uint8Array,
         amount_0: bigint,
         tok_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
         t_0: Uint8Array,
         pk_0: { bytes: Uint8Array },
         sh_0: { bytes: Uint8Array },
         sha_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  padTx(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, []>>;
  place(context: __compactRuntime.CircuitContext<PS>,
        poolId_0: Uint8Array,
        xToY_0: boolean,
        amountIn_0: bigint,
        minOut_0: bigint,
        expiry_0: bigint,
        kind_0: bigint,
        owner_0: Uint8Array,
        fp_0: Uint8Array,
        nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  placeS(context: __compactRuntime.CircuitContext<PS>,
         poolId_0: Uint8Array,
         xToY_0: boolean,
         coinIn_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
         minOut_0: bigint,
         expiry_0: bigint,
         kind_0: bigint,
         owner_0: Uint8Array,
         fp_0: Uint8Array,
         nonce_0: Uint8Array,
         sh_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  trigger(context: __compactRuntime.CircuitContext<PS>,
          orderId_0: Uint8Array,
          licenceSecret_0: Uint8Array,
          fee_0: bigint,
          net_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  triggerO(context: __compactRuntime.CircuitContext<PS>,
           orderId_0: Uint8Array,
           licenceSecret_0: Uint8Array,
           fee_0: bigint,
           net_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  cancel(context: __compactRuntime.CircuitContext<PS>,
         orderId_0: Uint8Array,
         nonce_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  cancelT(context: __compactRuntime.CircuitContext<PS>,
          orderId_0: Uint8Array,
          tok_0: { nonce: Uint8Array, color: Uint8Array, value: bigint },
          t_0: Uint8Array,
          pk_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  expire(context: __compactRuntime.CircuitContext<PS>, orderId_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  sweep(context: __compactRuntime.CircuitContext<PS>,
        key_0: Uint8Array,
        isOrder_0: boolean,
        amount_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  pause(context: __compactRuntime.CircuitContext<PS>,
        secret_0: Uint8Array,
        trade_0: boolean,
        deposit_0: boolean,
        placing_0: boolean,
        withdrawUntil_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  pausePool(context: __compactRuntime.CircuitContext<PS>,
            secret_0: Uint8Array,
            poolId_0: Uint8Array,
            trade_0: boolean,
            deposit_0: boolean): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setFlags(context: __compactRuntime.CircuitContext<PS>,
           adminSecret_0: Uint8Array,
           poolId_0: Uint8Array,
           expected_0: Flags,
           next_0: Flags,
           openWithdrawals_0: boolean,
           deadline_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setKeys(context: __compactRuntime.CircuitContext<PS>,
          adminSecret_0: Uint8Array,
          which_0: bigint,
          newSecret_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setLicence(context: __compactRuntime.CircuitContext<PS>,
             adminSecret_0: Uint8Array,
             slot_0: bigint,
             key_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setPoolCfg(context: __compactRuntime.CircuitContext<PS>,
             adminSecret_0: Uint8Array,
             creationFee_0: bigint,
             feeColor_0: Uint8Array,
             protoBps_0: bigint,
             fillBps_0: bigint,
             minAmount_0: bigint,
             maxLife_0: bigint,
             to_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setPoolMin(context: __compactRuntime.CircuitContext<PS>,
             adminSecret_0: Uint8Array,
             poolId_0: Uint8Array,
             minX_0: bigint,
             minY_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  withdrawFees(context: __compactRuntime.CircuitContext<PS>,
               adminSecret_0: Uint8Array,
               count_0: bigint,
               colour_0: Uint8Array,
               amount_0: bigint,
               to_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setQuotes(context: __compactRuntime.CircuitContext<PS>,
            adminSecret_0: Uint8Array,
            count_0: bigint,
            list_0: Uint8Array[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setTiers(context: __compactRuntime.CircuitContext<PS>,
           adminSecret_0: Uint8Array,
           count_0: bigint,
           list_0: bigint[]): Promise<__compactRuntime.CircuitResults<PS, []>>;
  setFeeSide(context: __compactRuntime.CircuitContext<PS>,
             adminSecret_0: Uint8Array,
             poolId_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  withdrawUnclaimed(context: __compactRuntime.CircuitContext<PS>,
                    adminSecret_0: Uint8Array,
                    colour_0: Uint8Array,
                    amount_0: bigint,
                    to_0: { bytes: Uint8Array }): Promise<__compactRuntime.CircuitResults<PS, []>>;
  seed(context: __compactRuntime.CircuitContext<PS>,
       adminSecret_0: Uint8Array,
       which_0: bigint,
       poolId_0: Uint8Array,
       start_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  nsPoolIdOf(context: __compactRuntime.CircuitContext<PS>,
             colorX_0: Uint8Array,
             colorY_0: Uint8Array,
             feeBps_0: bigint,
             kind_0: bigint,
             creator_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  creatorKeyOf(context: __compactRuntime.CircuitContext<PS>,
               kind_0: bigint,
               creator_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  allowedMark(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  createPoolNs(context: __compactRuntime.CircuitContext<PS>,
               colorX_0: Uint8Array,
               colorY_0: Uint8Array,
               feeBps_0: bigint,
               amtX_0: bigint,
               amtY_0: bigint,
               shares0_0: bigint,
               lockAll_0: boolean,
               lpTo_0: { bytes: Uint8Array },
               minX_0: bigint,
               minY_0: bigint): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  allowCreator(context: __compactRuntime.CircuitContext<PS>,
               adminSecret_0: Uint8Array,
               kind_0: bigint,
               creator_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  revokeCreator(context: __compactRuntime.CircuitContext<PS>,
                adminSecret_0: Uint8Array,
                kind_0: bigint,
                creator_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  revokeCreatorKey(context: __compactRuntime.CircuitContext<PS>,
                   adminSecret_0: Uint8Array,
                   key_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  triggerAt(context: __compactRuntime.CircuitContext<PS>,
            orderId_0: Uint8Array,
            poolId_0: Uint8Array,
            licenceSecret_0: Uint8Array,
            fee_0: bigint,
            net_0: bigint,
            atLeast_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  triggerOAt(context: __compactRuntime.CircuitContext<PS>,
             orderId_0: Uint8Array,
             poolId_0: Uint8Array,
             licenceSecret_0: Uint8Array,
             fee_0: bigint,
             net_0: bigint,
             atLeast_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
}

export type Ledger = {
  readonly cfg: Config;
  readonly poolCfg: PoolCfg;
  readonly halt: Halt;
  readonly wpause: WPause;
  readonly keys: Keys;
  readonly licences: Uint8Array[];
  pools: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): Pool;
    within(klt_0: Uint8Array, hi_0: bigint, kge_0: Uint8Array, lo_0: bigint): boolean;
    [Symbol.iterator](): Iterator<[Uint8Array, Pool]>
  };
  res: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): {
      isEmpty(): boolean;
      size(): bigint;
      member(key_1: Uint8Array): boolean;
      lookup(key_1: Uint8Array): { read(): bigint };
      within(klt_0: Uint8Array, hi_0: bigint, kge_0: Uint8Array, lo_0: bigint): boolean
    };
    within(klt_0: Uint8Array, hi_0: bigint, kge_0: Uint8Array, lo_0: bigint): boolean
  };
  pend: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): Pend;
    within(klt_0: Uint8Array, hi_0: bigint, kge_0: Uint8Array, lo_0: bigint): boolean;
    [Symbol.iterator](): Iterator<[Uint8Array, Pend]>
  };
  orders: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): Order;
    within(klt_0: Uint8Array, hi_0: bigint, kge_0: Uint8Array, lo_0: bigint): boolean;
    [Symbol.iterator](): Iterator<[Uint8Array, Order]>
  };
  readonly feesHeld: bigint;
  unclaimed: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): { read(): bigint };
    within(klt_0: Uint8Array, hi_0: bigint, kge_0: Uint8Array, lo_0: bigint): boolean
  };
  ext: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): {
      isEmpty(): boolean;
      size(): bigint;
      member(key_1: Uint8Array): boolean;
      lookup(key_1: Uint8Array): { read(): bigint };
      within(klt_0: Uint8Array, hi_0: bigint, kge_0: Uint8Array, lo_0: bigint): boolean
    };
    within(klt_0: Uint8Array, hi_0: bigint, kge_0: Uint8Array, lo_0: bigint): boolean
  };
  extRec: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): Uint8Array;
    within(klt_0: Uint8Array, hi_0: bigint, kge_0: Uint8Array, lo_0: bigint): boolean;
    [Symbol.iterator](): Iterator<[Uint8Array, Uint8Array]>
  };
  readonly extCell: Uint8Array;
}

export declare class Contract<PS = any, W extends Witnesses<PS> = Witnesses<PS>> {
  witnesses: W;
  circuits: Circuits<PS>;
  impureCircuits: ImpureCircuits<PS>;
  provableCircuits: ProvableCircuits<PS>;
  constructor(witnesses: W);
  initialState(context: __compactRuntime.ConstructorContext<PS>,
               adminSecret_0: Uint8Array,
               guardianSecret_0: Uint8Array,
               quoteCount_0: bigint,
               quoteList_0: Uint8Array[],
               tierCount_0: bigint,
               tierList_0: bigint[],
               withdrawPauseMax_0: bigint,
               unclaimedAfter_0: bigint,
               creationFee_0: bigint,
               feeColor_0: Uint8Array,
               protoBps_0: bigint,
               fillBps_0: bigint,
               minAmount_0: bigint,
               maxLife_0: bigint): Promise<__compactRuntime.ConstructorResult<PS>>;
}

export declare function ledger(state: __compactRuntime.StateValue | __compactRuntime.ChargedState): Ledger;
export declare const pureCircuits: PureCircuits;
export declare const expectedVk: Record<string, string>;
export declare const circuitSignatures: __compactRuntime.CircuitSignatures;
export declare const declaredInterfaces: __compactRuntime.DeclaredInterfaces;
