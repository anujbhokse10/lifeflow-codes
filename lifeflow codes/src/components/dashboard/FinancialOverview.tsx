import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { TrendingUp, TrendingDown, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

const COLORS = {
  expenses: '#ef4444',
  savings: '#10b981',
  insurance: '#6366f1',
  emi: '#ec4899',
};

export default function FinancialOverview({ expenses, savings, insurance, emi }) {
  const data = [
    { name: 'Expenses', value: expenses, color: COLORS.expenses },
    { name: 'Savings', value: savings, color: COLORS.savings },
    { name: 'Insurance', value: insurance, color: COLORS.insurance },
    { name: 'EMI', value: emi, color: COLORS.emi },
  ].filter(item => item.value > 0);

  const total = expenses + savings + insurance + emi;
  const netBalance = savings - expenses - insurance - emi;
  const savingsRate = total > 0 ? ((savings / total) * 100).toFixed(1) : 0;

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card className="border-none shadow-lg bg-white/80 backdrop-blur-lg">
        <CardHeader>
          <CardTitle>Financial Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-gray-500">
              <div className="text-center">
                <AlertCircle className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>No financial data for this month</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-none shadow-lg bg-white/80 backdrop-blur-lg">
        <CardHeader>
          <CardTitle>Financial Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`p-4 rounded-xl ${netBalance >= 0 ? 'bg-green-50' : 'bg-red-50'}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-700">Net Balance</span>
              {netBalance >= 0 ? (
                <TrendingUp className="w-5 h-5 text-green-600" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-600" />
              )}
            </div>
            <p className={`text-2xl font-bold ${netBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              ₹{Math.abs(netBalance).toLocaleString()}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              {netBalance >= 0 ? 'Surplus this month' : 'Deficit this month'}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-4 rounded-xl bg-purple-50"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-700">Savings Rate</span>
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-purple-600">{savingsRate}%</p>
            <p className="text-sm text-gray-600 mt-1">
              {savingsRate >= 20 ? 'Great savings habit!' : 'Try to save more'}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-4 rounded-xl bg-blue-50"
          >
            <span className="font-semibold text-gray-700 block mb-3">Monthly Breakdown</span>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">💰 Savings</span>
                <span className="font-medium text-green-600">₹{savings.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">💸 Expenses</span>
                <span className="font-medium text-red-600">₹{expenses.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">🛡️ Insurance</span>
                <span className="font-medium text-indigo-600">₹{insurance.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">💳 EMI</span>
                <span className="font-medium text-pink-600">₹{emi.toLocaleString()}</span>
              </div>
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </div>
  );
}