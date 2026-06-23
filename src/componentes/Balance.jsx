
function Balance({ total, ingreso, egreso })
{
    return(
        <div className="px-8 py-10 bg-slate-50/50 dark:bg-primary/5 flex flex-col items-center justify-center text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-slate-500 dark:text-primary/70 mb-2">
          Total Balance
        </p>
        <h2
          className="text-6xl font-black text-slate-900 dark:text-white tracking-tighter"
        >
          ${total}
        </h2>
        <div className="mt-6 flex gap-8">
          <div className="text-center">
            <p
              className="text-xs text-slate-400 dark:text-slate-500 uppercase font-bold"
            >
              Income
            </p>
            <p className="text-emerald-500 font-bold text-lg">+${ingreso}</p>
          </div>
          <div className="w-px bg-slate-200 dark:bg-primary/10"></div>
          <div className="text-center">
            <p
              className="text-xs text-slate-400 dark:text-slate-500 uppercase font-bold"
            >
              Expense
            </p>
            <p className="text-rose-500 font-bold text-lg">-${egreso}</p>
          </div>
        </div>
      </div>
    )

}

export default Balance;