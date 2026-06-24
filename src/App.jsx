import { useState,useEffect } from 'react'
import Cabecera from './componentes/Cabecera';
import Balance from './componentes/Balance';
import Transaccion from './componentes/Transacion';
import Historial from './componentes/Historial';
import Footer from './componentes/Footer';
import BotonDark from './componentes/BotonDark';
import { compile } from 'tailwindcss';
function App() {

  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const botonDark = () => setIsDarkMode(!isDarkMode);

   // FASE 1 - Requerimiento 1: Estado transactions
  const [transactions, setTransactions] = useState([]);
  
  // FASE 1 - Requerimiento 2: Estados text y amount
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');

  // FASE 1 - Requerimiento 3: Función addTransaction
  const addTransaction = (e) => {
    e.preventDefault();
    
    const newTransaction = {
      id: Date.now(),
      text: text,
      amount: parseFloat(amount)
    };
    
    setTransactions([...transactions, newTransaction]);
    setText('');
    setAmount('');
    
    console.log('Transacción agregada:', newTransaction);
    console.log('Total transacciones:', transactions.length + 1);
  };

  // FASE 2 - Requerimiento 5: Función deleteTransaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  };

  // FASE 2 - Requerimiento 6: Cálculo del total con reduce
  const total = transactions.reduce((acc, transaction) => acc + transaction.amount, 0);
  
  const income = transactions
    .filter(transaction => transaction.amount > 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);
  
  const expense = transactions
    .filter(transaction => transaction.amount < 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);
  
 return (
  <> 
    <div className="max-w-4xl w-full bg-white dark:bg-card-dark rounded-xl shadow-2xl overflow-hidden border border-slate-200 dark:border-primary/10">
      <Cabecera />
      
      {/* Enviamos el balance calculado */}
      <Balance 
          total={total.toFixed(2)} 
          ingreso={income.toFixed(2)} 
          egreso={Math.abs(expense).toFixed(2)} 
        />  
      
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x border-t border-slate-100 dark:border-primary/10 dark:divide-primary/10">
        
        {/* Pasamos estados y función de envío */}
        <Transaccion 
          text={text}
          setText={setText}
          amount={amount}
          setAmount={setAmount}
          addTransaction={addTransaction}
        />
        
        {/* Pasamos lista y función de borrado */}
        <Historial 
          transactions={transactions}
          deleteTransaction={deleteTransaction}
        /> 
      </div>
      <Footer />  
    </div>

    <div className="fixed bottom-6 right-6 flex flex-col gap-1 md:gap-3">
      <BotonDark isDarkMode={isDarkMode} botonDark={botonDark} />

    </div>


  </>
);
}

export default App
