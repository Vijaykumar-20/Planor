import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, PieChart, TrendingUp, AlertCircle } from 'lucide-react';
import './BudgetCalculator.css';

const BudgetCalculator = ({ totalBudget = 2500, expenses = [] }) => {
  const defaultExpenses = [
    { category: 'Flights', amount: 800, color: '#9b4dff' },
    { category: 'Hotels', amount: 1200, color: '#00f2ff' },
    { category: 'Activities', amount: 300, color: '#ff00e6' },
    { category: 'Food', amount: 200, color: '#39ff14' },
  ];

  const data = expenses.length > 0 ? expenses : defaultExpenses;
  const spent = useMemo(() => data.reduce((acc, curr) => acc + curr.amount, 0), [data]);
  const percentage = Math.min(Math.round((spent / totalBudget) * 100), 100);

  return (
    <motion.div 
      className="budget-calculator glass-panel animate-fade-in"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="budget-header">
        <div className="budget-title">
          <DollarSign size={20} className="icon-purple" />
          <h3>Trip <span>Budget</span></h3>
        </div>
        <div className="budget-summary">
          <span className="spent">${spent}</span>
          <span className="total">/ ${totalBudget}</span>
        </div>
      </div>

      <div className="progress-container">
        <div className="progress-bar-bg">
          <motion.div 
            className="progress-bar-fill"
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          ></motion.div>
        </div>
        <div className="progress-stats">
          <span>{percentage}% Spent</span>
          <span>${totalBudget - spent} Remaining</span>
        </div>
      </div>

      <div className="expense-breakdown">
        {data.map((item, index) => (
          <div key={index} className="breakdown-item">
            <div className="category-info">
              <span className="dot" style={{ backgroundColor: item.color }}></span>
              <span className="category-name">{item.category}</span>
            </div>
            <span className="category-amount">${item.amount}</span>
          </div>
        ))}
      </div>

      {percentage > 90 && (
        <div className="budget-alert animate-pulse">
          <AlertCircle size={16} />
          <span>Approaching budget limit!</span>
        </div>
      )}
    </motion.div>
  );
};

export default BudgetCalculator;
