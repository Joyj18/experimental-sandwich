import { Clarinet, Tx, Chain, Account, types } from 'https://deno.land/x/clarinet@v1.0.4/index.ts';
import { assertEquals } from 'https://deno.land/std@0.170.0/testing/asserts.ts';

Clarinet.test({
  name: "Verify access permission management in experimental-sandwich",
  async fn(chain: Chain, accounts: Map<string, Account>) {
    const deployer = accounts.get('deployer')!;
    const userA = accounts.get('wallet_1')!;
    const userB = accounts.get('wallet_2')!;

    // Test initial state and core functionalities
    let block = chain.mineBlock([
      Tx.contractCall('sandwich-permissions', 'set-admin', [types.principal(userA.address)], deployer.address)
    ]);

    // Add more test scenarios for permission management
    assertEquals(block.receipts[0].result, '(ok true)');
  }
});