
import React, { useState } from 'react';
import {
  LayoutDashboard, ArrowUpRight, ArrowDownLeft,
  Plus, PieChart as PieIcon, TrendingUp, Search, Trash2, Edit3, X, Wallet, Filter
} from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

// Mock Data
const DATA = [
  { id: 1, date: '01 Apr', amount: 5000, category: 'Salary', type: 'income', name: 'Monthly Payout' },
  { id: 2, date: '02 Apr', amount: 150, category: 'Food', type: 'expense', name: 'Zomato' },
  { id: 3, date: '03 Apr', amount: 1200, category: 'Rent', type: 'expense', name: 'House Rent' },
  { id: 4, date: '04 Apr', amount: 300, category: 'Bills', type: 'expense', name: 'Electricity' },
  { id: 5, date: '05 Apr', amount: 800, category: 'Freelance', type: 'income', name: 'Web Design' },
];

// Minimalist Luxury Colors for Charts
const COLORS = ['#C2410C', '#3F6212', '#8B5E3C', '#A8A29E', '#D6D3D1'];

function App() {
  const [transactions, setTransactions] = useState(DATA);
  const [role, setRole] = useState('Admin');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const income = transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
  const balance = income - expense;

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || t.type === filter;
    return matchesSearch && matchesFilter;
  });

  const handleSave = (form) => {
    if (editData) {
      setTransactions(prev => prev.map(t => t.id === editData.id ? { ...form, id: editData.id } : t));
    } else {
      setTransactions(prev => [...prev, { ...form, id: Date.now() }]);
    }
    setIsModalOpen(false);
    setEditData(null);
  };

  const handleDelete = (id) => setTransactions(prev => prev.filter(t => t.id !== id));
  const handleEdit = (t) => { setEditData(t); setIsModalOpen(true); };

  return (
    // Background: Cream/Beige (#FDFCF0), Text: Espresso (#262626)
    <div className="min-h-screen bg-[#FDFCF0] text-[#262626] font-sans pb-12">

      {/* NAVBAR */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-[#E5E5E5] px-8 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3 font-bold text-2xl tracking-tight text-[#C2410C]">
          <div className="bg-[#C2410C] p-2 rounded-lg text-white shadow-sm">
            <LayoutDashboard size={24} />
          </div>
          <span>Zorvyn<span className="text-[#3F6212] font-light">Finance</span></span>
        </div>

        {/* Secondary Color: Olive Drab (#3F6212) for toggle */}
        <div className="flex bg-[#F5F5F4] p-1 rounded-xl border border-stone-200">
          {['Admin', 'Viewer'].map(r => (
            <button key={r} onClick={() => setRole(r)}
              className={`px-5 py-1.5 rounded-lg text-sm font-semibold transition-all ${role === r ? 'bg-white shadow-sm text-[#C2410C]' : 'text-stone-500 hover:text-stone-700'}`}>
              {r}
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-6xl mx-auto mt-10 px-6">

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Primary: Burnt Orange (#C2410C) */}
          <div className="bg-[#C2410C] p-8 rounded-3xl shadow-lg text-white relative overflow-hidden group">
            <Wallet className="absolute right-[-20px] top-[-20px] size-40 opacity-10 group-hover:scale-110 transition-transform duration-500" />
            <p className="text-orange-50 font-medium mb-1">Total Balance</p>
            <h2 className="text-4xl font-bold tracking-tight">${balance.toLocaleString()}</h2>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-200 flex justify-between items-center group hover:border-[#3F6212]/30 transition-colors">
            <div>
              <p className="text-stone-500 font-medium mb-1">Income</p>
              <h2 className="text-3xl font-bold text-[#3F6212]">${income.toLocaleString()}</h2>
            </div>
            <div className="bg-[#3F6212]/10 p-4 rounded-2xl text-[#3F6212] group-hover:scale-110 transition-transform">
              <ArrowUpRight size={28} />
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-200 flex justify-between items-center group hover:border-orange-200 transition-colors">
            <div>
              <p className="text-stone-500 font-medium mb-1">Expenses</p>
              <h2 className="text-3xl font-bold text-stone-800">${expense.toLocaleString()}</h2>
            </div>
            <div className="bg-orange-50 p-4 rounded-2xl text-[#C2410C] group-hover:scale-110 transition-transform">
              <ArrowDownLeft size={28} />
            </div>
          </div>
        </div>


        {/* --- CHARTS SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2 text-[#262626]">
              <TrendingUp size={18} className="text-[#C2410C]" /> Balance Trend
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={DATA}>
                  <XAxis dataKey="date" stroke="#A8A29E" fontSize={12} />
                  <YAxis stroke="#A8A29E" fontSize={12} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #E5E5E5', backgroundColor: '#FFF' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="#C2410C"
                    strokeWidth={3}
                    dot={{ r: 6, fill: '#C2410C' }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm text-center">
            <h3 className="font-bold mb-4 flex items-center gap-2 text-left text-[#262626]">
              <PieIcon size={18} className="text-[#3F6212]" /> Spending Patterns
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DATA.filter(t => t.type === 'expense')}
                    dataKey="amount"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                  >
                    {DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
              {DATA.filter(t => t.type === 'expense').map((t, i) => (
                <div key={i} className="flex items-center gap-1 text-xs font-medium text-stone-500">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                  {t.category}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- INSIGHTS SECTION --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-[#3F6212] p-6 rounded-2xl shadow-md text-white flex justify-between items-center">
            <div>
              <p className="text-xs font-bold uppercase opacity-80 tracking-widest">Top Spending Category</p>
              <h3 className="text-3xl font-bold mt-2">Rent</h3>
              <p className="text-sm opacity-90 mt-1">$1,200 this month</p>
            </div>
            <div className="bg-white/10 p-4 rounded-full">
              <ArrowDownLeft size={32} className="text-white" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex justify-between items-center">
            <div>
              <p className="text-xs font-bold uppercase text-[#3F6212] tracking-widest">Monthly Savings Rate</p>
              <h3 className="text-3xl font-bold mt-2 text-[#262626]">
                {income > 0 ? ((balance / income) * 100).toFixed(0) : 0}%
              </h3>
              <p className="text-sm text-stone-500 mt-1">of total income saved</p>
            </div>
            <div className="bg-stone-50 p-4 rounded-full">
              <TrendingUp size={32} className="text-[#3F6212]" />
            </div>
          </div>
        </div>


        {/* TRANSACTIONS LIST */}
        <div className="bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden">
          <div className="p-8 border-b border-stone-50 flex flex-col gap-6">

            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold text-[#262626]">Transactions</h3>
                <p className="text-sm text-stone-400 font-medium">Manage and monitor your daily cashflow</p>
              </div>

              {role === 'Admin' && (
                <button
                  onClick={() => { setEditData(null); setIsModalOpen(true); }}
                  className="w-full sm:w-auto bg-[#C2410C] hover:bg-[#A3370B] text-white px-8 py-3.5 rounded-2xl flex items-center justify-center gap-2 font-bold transition-all shadow-md active:scale-95"
                >
                  <Plus size={20} /> Add New
                </button>
              )}
            </div>

            {/* FILTER BAR */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-stone-50 p-3 rounded-2xl">
              <div className="flex bg-white p-1 rounded-xl shadow-sm border border-stone-200 w-full md:w-auto">
                {['all', 'income', 'expense'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilter(type)}
                    className={`px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex-1 md:flex-none ${filter === type
                      ? 'bg-[#3F6212] text-white shadow-sm'
                      : 'text-stone-400 hover:text-stone-600'
                      }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                <input
                  placeholder="Search by name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-[#C2410C] transition-all outline-none text-sm font-medium"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-stone-50 text-stone-500 text-[11px] uppercase tracking-wider font-bold">
                  <th className="px-8 py-4 text-left">Details</th>
                  <th className="px-8 py-4 text-left">Category</th>
                  <th className="px-8 py-4 text-right">Amount</th>
                  <th className="px-8 py-4 text-center">Manage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map(t => (
                    <tr key={t.id} className="hover:bg-stone-50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex flex-col">
                          <span className="font-bold text-[#262626]">{t.name}</span>
                          <span className="text-xs text-stone-400 font-medium">{t.date}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="px-4 py-1.5 bg-stone-50 border border-stone-200 text-stone-600 rounded-xl text-xs font-bold">
                          {t.category}
                        </span>
                      </td>
                      <td className={`px-8 py-6 text-right font-bold text-lg ${t.type === 'income' ? 'text-[#3F6212]' : 'text-[#262626]'}`}>
                        {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                      </td>
                      <td className="px-8 py-6 text-center">
                        <div className="flex justify-center gap-2">
                          {role === 'Admin' ? (
                            <>
                              <button onClick={() => handleEdit(t)} className="p-2.5 text-stone-400 hover:text-[#C2410C] hover:bg-stone-100 rounded-xl transition-all">
                                <Edit3 size={18} />
                              </button>
                              <button onClick={() => handleDelete(t.id)} className="p-2.5 text-stone-400 hover:text-red-600 hover:bg-stone-100 rounded-xl transition-all">
                                <Trash2 size={18} />
                              </button>
                            </>
                          ) : (
                            <span className="text-[10px] text-stone-300 font-bold uppercase tracking-widest bg-stone-50 px-3 py-1 rounded-lg">View Only</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-8 py-20 text-center">
                      <div className="flex flex-col items-center gap-2 text-stone-400">
                        <Filter size={40} strokeWidth={1.5} />
                        <p className="font-bold">No transactions found</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[#262626]/60 backdrop-blur-sm flex justify-center items-center z-[100] p-6">
          <div className="bg-white p-10 rounded-[2rem] w-full max-w-md shadow-2xl border border-stone-200">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-[#262626]">{editData ? 'Edit Entry' : 'New Entry'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-stone-100 rounded-full text-stone-400"><X size={24} /></button>
            </div>
            <form className="space-y-6" onSubmit={(e) => {
              e.preventDefault();
              const form = {
                name: e.target.name.value,
                amount: Number(e.target.amount.value),
                category: e.target.category.value,
                type: e.target.type.value,
                date: editData ? editData.date : 'Today'
              };
              handleSave(form);
            }}>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider ml-1">Name</label>
                <input name="name" defaultValue={editData?.name} className="w-full bg-stone-50 border-none p-4 rounded-xl focus:ring-2 focus:ring-[#C2410C] outline-none font-medium" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider ml-1">Amount</label>
                  <input name="amount" type="number" defaultValue={editData?.amount} className="w-full bg-stone-50 border-none p-4 rounded-xl focus:ring-2 focus:ring-[#C2410C] outline-none font-bold" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider ml-1">Type</label>
                  <select name="type" defaultValue={editData?.type || 'expense'} className="w-full bg-stone-50 border-none p-4 rounded-xl focus:ring-2 focus:ring-[#C2410C] font-semibold">
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider ml-1">Category</label>
                <input name="category" defaultValue={editData?.category} className="w-full bg-stone-50 border-none p-4 rounded-xl focus:ring-2 focus:ring-[#C2410C] outline-none font-medium" required />
              </div>
              <button type="submit" className="w-full bg-[#C2410C] hover:bg-[#A3370B] text-white py-5 rounded-2xl font-bold shadow-lg transition-all active:scale-95">
                {editData ? 'Update Record' : 'Save Transaction'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
