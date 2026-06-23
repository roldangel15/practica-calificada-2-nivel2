
function Cabecera()
{
    
return(
  <header
        className="flex items-center justify-between px-8 py-6 border-b border-slate-100 dark:border-primary/10"
      >
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-lg text-white">
            <span className="material-symbols-outlined block"
              >account_balance_wallet</span
            >
          </div>
          <h1
            className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white"
          >
            React Wallet
          </h1>
        </div>
        <button
          className="p-2 hover:bg-slate-100 dark:hover:bg-primary/20 rounded-full transition-colors"
        >
          <span
            className="material-symbols-outlined text-slate-500 dark:text-slate-400"
            >settings</span
          >
        </button>
      </header>

)



}

export default Cabecera;