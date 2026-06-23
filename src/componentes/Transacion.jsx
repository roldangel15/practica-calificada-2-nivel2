function Transaccion({ text, setText, amount, setAmount, addTransaction }) {
  return (
    <section className="p-8">
      <h3 className="text-lg font-bold mb-6 text-slate-800 dark:text-white flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-xl">add_circle</span>
        Nueva Transacción
      </h3>
      
      {/* Añadimos el onSubmit de React */}
      <form className="space-y-5" onSubmit={addTransaction}>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 ml-1">Concepto</label>
          <input
            className="w-full h-12 px-4 rounded-lg border border-slate-200 dark:border-primary/20 bg-white dark:bg-input-dark text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
            placeholder="Ej. Alquiler"
            type="text"
            required
            value={text}
            onChange={(e) => setText(e.target.value)} // Controla el estado text
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 ml-1">Monto</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 font-bold">$</span>
            <input
              className="w-full h-12 pl-8 pr-4 rounded-lg border border-slate-200 dark:border-primary/20 bg-white dark:bg-input-dark text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
              placeholder="0.00"
              type="number"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)} // Controla el estado amount
            />
          </div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 italic">
            (Positivo = ingreso, negativo = gasto)
          </p>
        </div>
       <button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"> <span className="material-symbols-outlined">add</span> Agregar Transacción </button>
      </form>
    </section>
  );
}
export default Transaccion;
