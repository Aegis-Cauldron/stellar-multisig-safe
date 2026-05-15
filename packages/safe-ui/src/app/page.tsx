export default function SafeDashboard() {
  return (
    <main>
      <header className="flex justify-between items-center mb-12 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Aegis Vaults</h1>
          <p className="text-slate-500 mt-1">soroban:testnet:CA3...9B2X</p>
        </div>
        <button className="bg-slate-900 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-slate-800 transition-colors shadow-sm">
          Connect Wallet
        </button>
      </header>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Pending Transactions</h2>

            {/* Mock Pending TX */}
            <div className="border border-slate-200 rounded-xl p-5 hover:border-blue-400 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <span className="bg-blue-100 text-blue-700 font-bold px-3 py-1 rounded-full text-sm">TX #1</span>
                  <span className="text-slate-600 font-medium">Send <span className="text-slate-900 font-bold">50,000 USDC</span></span>
                </div>
                <div className="text-sm font-semibold bg-slate-100 px-3 py-1 rounded-full text-slate-600">
                  2 / 3 Confirmations
                </div>
              </div>
              <div className="text-sm text-slate-500 mb-6">To: GB7X...9A2P</div>

              <div className="flex gap-3">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition-colors">
                  Sign & Execute
                </button>
                <button className="flex-1 bg-white border border-slate-200 text-slate-700 font-semibold py-2.5 rounded-lg hover:bg-slate-50 transition-colors">
                  Reject
                </button>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold mb-4">Treasury Balance</h3>
            <div className="text-4xl font-bold tracking-tight mb-1">124,500.00</div>
            <div className="text-slate-500 font-medium mb-6">USDC</div>
            <button className="w-full bg-slate-100 text-slate-700 font-semibold py-3 rounded-xl hover:bg-slate-200 transition-colors">
              New Transaction
            </button>
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold mb-4">Owners (3)</h3>
            <ul className="space-y-3 text-sm text-slate-600 font-mono">
              <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div>GAX3...L9M1 (You)</li>
              <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-slate-300"></div>GBZ8...P2K4</li>
              <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-slate-300"></div>GCR5...T7N9</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}