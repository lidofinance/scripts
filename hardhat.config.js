module.exports = {
  networks: {
    hardhat: {
      chainId: 1,
      // Hardhat's default confirmation offset can fork before Depot executed the vote.
      ...(process.env.DEPOT_FORK_BLOCK && {
        forking: {
          url: process.env.ETH_RPC_URL,
          blockNumber: Number(process.env.DEPOT_FORK_BLOCK),
        },
      }),
      // Core's PDG tests require the Prague BLS12-381 precompiles.
      hardfork: "prague",
      // Core's vault role fixtures use signers beyond the default 20 accounts.
      accounts: { count: 30 },
      chains: {
        560048: {
          hardforkHistory: {
            cancun: 0,
          },
        }
      }
    },
  },
};
