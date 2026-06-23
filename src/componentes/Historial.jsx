function Historial({ transactions, deleteTransaction }) {
  return (
    <section className="p-8">
      <h3 className="text-lg font-bold mb-6 text-slate-800 dark:text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-xl">history</span>
          Historial
        </div>
        <span className="text-xs font-normal text-slate-400 dark:text-slate-500">Últimos movimientos</span>
      </h3>
      
      <div className="space-y-3">
        {/* Renderizado dinámico de la lista */}
        {transactions.map((transaction) => {
          const isIncome = transaction.amount > 0;
          
          return (
            <div
              key={transaction.id}
              className={`group relative flex items-center justify-between p-4 bg-slate-50 dark:bg-primary/5 rounded-lg border-l-4 ${
                isIncome ? 'border-emerald-500' : 'border-rose-500'
              } hover:bg-slate-100 dark:hover:bg-primary/10 transition-all`}
            >
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  {transaction.text}
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                  Reciente
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className={`font-black tracking-tight ${isIncome ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {isIncome ? '+' : ''}${transaction.amount.toFixed(2)}
                </span>
                <button
                  onClick={() => deleteTransaction(transaction.id)} // Llama a la función de borrado
                  className="w-6 h-6 flex items-center justify-center rounded-full bg-slate-200 dark:bg-slate-700 text-slate-500 hover:bg-rose-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>
            </div>
          );
        })}

        {/* Placeholder si la lista está vacía */}
        {transactions.length === 0 && (
          <div className="border-2 border-dashed border-slate-100 dark:border-primary/5 rounded-lg p-8 flex flex-col items-center justify-center text-slate-300 dark:text-slate-700">
            <span className="material-symbols-outlined text-3xl mb-1">receipt_long</span>
            <p className="text-xs">No hay más transacciones</p>
          </div>
        )}
      </div>
    </section>
  );
}
export default Historial;
