/**
* @aegis/sdk
* Wrapper for interacting with Aegis Multi-Sig Soroban contracts.
*/

export class AegisSafeClient {
    private network: string;
private contractId: string;

constructor(network: string = 'testnet', contractId: string) {
        this.network = network;
        this.contractId = contractId;
    }

    /**
     * MOCK: Propose a transaction to the multi-sig.
     */
    public async proposeTransaction(proposer: string, to: string, amount: number): Promise<number> {
        console.log(`[SDK] Proposing TX to send ${amount} to ${to}`);
        return 1; // mock tx id
    }

    /**
     * MOCK: Approve a pending transaction.
     */
    public async approveTransaction(approver: string, txId: number): Promise<boolean> {
        console.log(`[SDK] Approver ${approver} signing TX ${txId}`);
        return true;
    }
}