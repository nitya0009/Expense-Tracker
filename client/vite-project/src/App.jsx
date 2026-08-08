
import {
  DollarSign,
  Plus,
  ShoppingCart,
  TrendingUp,
  Wallet,
} from "lucide-react";

import StatCard from "./StatCard";
import SpendingChart from "./SpendingChart";
import CategoryChart from "./CategoryChart";
import TransactionList from "./TransactionList";
import Model from "./Model";
import {
  fetchExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "./api";
import React, { useEffect, useState } from "react";

function App() {
  const [expenses, setExpense] = useState([]);
  const[isLoading,setLoading]=useState(false);
  const [isModelOpen, setIsModelOpen] = useState(false);

const [editingExpense, setEditingExpense] = useState(null);

const [searchTerm, setSearchTerm] = useState("");

const [filterCategory, setFilterCategory] = useState("All");
  


  // Stats Calculation
  const calculationStats = (expenseList) => {
    const list = expenseList || [];

    const total = list.reduce(
      (sum, e) => sum + Number(e.amount || 0),
      0
    );

    const categoryTotals = list.reduce((acc, e) => {
      acc[e.category] =
        (acc[e.category] || 0) + Number(e.amount || 0);
      return acc;
    }, {});

    return {
      total,
      count: list.length,
      avg: list.length > 0 ? total / list.length : 0,
      highest:
        list.length > 0
          ? Math.max(...list.map((e) => Number(e.amount) || 0))
          : 0,
      categoryTotals,
    };
  };

  const stats = calculationStats(expenses);
  // Load initial data
useEffect(() => {
  const load = async () => {
    setLoading(true);

    try {
      const [expData] = await Promise.all([fetchExpenses()]);

      const normalized = (expData || []).map((e) => ({
        ...e,
        date: e?.date
          ? String(e.date).split("T")[0]
          : new Date().toISOString().split("T")[0],
      }));

      setExpense(normalized);
    } catch (error) {
      console.error("load error:", error);
    } finally {
      setLoading(false);
    }
  };

  load();
}, []);
// Add Edit and Delete Functions

const handleAddExpense = async (payload) => {
  try {
    const created = await createExpense(payload);

    if (!created)
      throw new Error("No created expense returned");

    setExpense((prev) => [
      {
        ...created,
        date: created.date.split("T")[0],
      },
      ...prev,
    ]);

    setIsModelOpen(false);
    setEditingExpense(null);
  } catch (error) {
    console.error("Create error:", error);
  }
};
const onEdit = (expense) => {
  setEditingExpense(expense);
  setIsModelOpen(true);
};

const handleSaveEdit = async (payload) => {
  if (!editingExpense) return;

  try {
    const updated = await updateExpense(editingExpense._id, payload);

    setExpense((prev) =>
      prev.map((e) =>
        e._id === updated._id
          ? {
              ...updated,
              date: updated.date.split("T")[0],
            }
          : e
      )
    );

    setEditingExpense(null);
    setIsModelOpen(false);
  } catch (error) {
    console.error("Create error:", error);
  }
};
const handleDelete = async (id) => {
  if (!window.confirm("Delete this Expense?")) return;

  try {
    await deleteExpense(id);

    setExpense((prev) =>
      prev.filter((expense) => expense._id !== id)
    );
  } catch (error) {
    console.error("Delete error:", error);
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      {/* Header */}
      <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 lg:py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-700 mb-1">
              Expense Tracker
            </h1>

            <p className="text-gray-700">
              Manage your finance with ease
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-gray-600 text-white rounded-xl font-semibold hover:shadow-2xl transition-all flex items-center gap-2"
            onClick={()=>{
              setEditingExpense(null);
              setIsModelOpen(true);
            }}>
              <Plus className="w-4 h-4" />
              Add Expense
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            value={`$${stats.total.toFixed(2)}`}
            title="Total Spent"
            icon={Wallet}
            subtitle="This Month"
            bgColor="bg-gradient-to-br from-indigo-500 to-indigo-600"
            iconColor="bg-indigo-700"
          />

          <StatCard
            value={stats.count}
            title="Expenses"
            icon={ShoppingCart}
            subtitle={`${stats.count} Transactions`}
            bgColor="bg-gradient-to-br from-green-500 to-green-600"
            iconColor="bg-green-700"
          />

          <StatCard
            value={`$${stats.avg.toFixed(2)}`}
            title="Average"
            icon={TrendingUp}
            subtitle="Per Expense"
            bgColor="bg-gradient-to-br from-yellow-500 to-yellow-600"
            iconColor="bg-yellow-700"
          />

          <StatCard
            value={`$${stats.highest.toFixed(2)}`}
            title="Highest"
            icon={DollarSign}
            subtitle="Single Expense"
            bgColor="bg-gradient-to-br from-red-500 to-red-600"
            iconColor="bg-red-700"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
          <div className="lg:col-span-3">
            <SpendingChart expenses={expenses}/>
          </div>

          <div className="lg:col-span-2">
            <CategoryChart categoryTotal={stats.categoryTotals} />
          </div>
        </div>
    {/*Transactionlist*/}
<TransactionList
  expenses={expenses}
  onDelete={handleDelete}
  onEdit={onEdit}
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
  filterCategory={filterCategory}
  setFilterCategory={setFilterCategory}
  isLoading={isLoading}
/>
        
      </div>

      {/* <Model /> */}
     <Model
  isOpen={isModelOpen}
  onClose={() => {
    setIsModelOpen(false);
    setEditingExpense(null);
  }}
  onSubmit={editingExpense ? handleSaveEdit : handleAddExpense}
  initialData={editingExpense}
/>
    </div>
  );
}

export default App;