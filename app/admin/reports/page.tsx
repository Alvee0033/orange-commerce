"use client";

import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Download,
  Calendar,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const AdminReports = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold text-dark tracking-tight">
            Analytics & <span className="text-primary text-xl">Reports</span>
          </h1>
          <p className="text-gray text-sm font-medium mt-1">Deep dive into your shop's performance and growth trends.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="h-11 border-border font-bold text-gray uppercase tracking-wider text-[10px] rounded-xl px-6">
            <Calendar size={16} className="mr-2" /> This Month
          </Button>
          <Button className="bg-primary hover:bg-primary-dark font-bold shadow-lg shadow-primary/20 h-11 px-8 rounded-xl uppercase tracking-wider text-xs">
            <Download size={16} className="mr-2" /> Export PDF
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Yearly Revenue', value: '৳5,450,230', change: '+24.5%', isPositive: true },
          { label: 'Monthly Profit', value: '৳458,000', change: '+12.2%', isPositive: true },
          { label: 'Customer LTV', value: '৳12,650', change: '-3.1%', isPositive: false },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-border shadow-sm relative overflow-hidden group">
            <div className="relative z-10 flex justify-between items-start">
              <div>
                <p className="text-[10px] text-gray uppercase font-black tracking-[0.2em] mb-2">{stat.label}</p>
                <h3 className="text-3xl font-price font-extrabold text-dark mb-2">{stat.value}</h3>
                <div className={`flex items-center gap-1 text-xs font-bold ${stat.isPositive ? 'text-green-600' : 'text-red-500'}`}>
                  {stat.change}
                  {stat.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  <span className="text-gray/50 ml-1 font-medium">vs last period</span>
                </div>
              </div>
              <div className={`p-3 rounded-2xl bg-muted/30 ${stat.isPositive ? 'text-green-600' : 'text-red-500'}`}>
                {i === 0 ? <TrendingUp size={24} /> : i === 1 ? <LineChartIcon size={24} /> : <PieChartIcon size={24} />}
              </div>
            </div>
            <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${stat.isPositive ? 'from-green-500 to-emerald-400' : 'from-red-500 to-orange-400'} w-full opacity-30 group-hover:opacity-100 transition-opacity`}></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sales Performance (Animated Bar Chart Simulation) */}
        <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-dark flex items-center gap-2">
              <BarChart3 size={20} className="text-primary" /> Sales Performance
            </h3>
            <Button variant="ghost" size="icon" className="text-gray hover:text-dark">
              <Filter size={18} />
            </Button>
          </div>
          
          <div className="h-[250px] flex items-end justify-between gap-4 px-2">
            {[40, 70, 55, 90, 65, 85, 45, 75, 95, 60, 80, 50].map((height, i) => (
              <div key={i} className="flex-grow flex flex-col items-center gap-2 group">
                <div className="relative w-full h-full flex items-end justify-center">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 1, delay: i * 0.05, ease: "easeOut" }}
                    className={`w-full max-w-[20px] rounded-t-lg bg-gradient-to-t from-primary/80 to-primary group-hover:from-primary group-hover:to-orange-400 transition-all cursor-pointer relative`}
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-dark text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {Math.round(height * 4.5)}k
                    </div>
                  </motion.div>
                </div>
                <span className="text-[10px] font-bold text-gray uppercase tracking-tighter">
                  {['J','F','M','A','M','J','J','A','S','O','N','D'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Segments (Animated Pie Simulation) */}
        <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-dark flex items-center gap-2">
              <PieChartIcon size={20} className="text-blue-500" /> Audience Segmentation
            </h3>
            <div className="flex gap-2">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-[10px] font-bold text-gray uppercase">New</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-[10px] font-bold text-gray uppercase">Returning</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center p-4">
             <div className="relative w-48 h-48">
                {/* Simulated Pie with pure CSS for simplicity + beauty */}
                <div className="absolute inset-0 rounded-full border-[16px] border-muted"></div>
                <svg className="w-full h-full transform -rotate-90">
                  <motion.circle
                    cx="96"
                    cy="96"
                    r="80"
                    stroke="currentColor"
                    strokeWidth="16"
                    fill="transparent"
                    strokeDasharray="502"
                    initial={{ strokeDashoffset: 502 }}
                    animate={{ strokeDashoffset: 150 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="text-primary"
                  />
                  <motion.circle
                    cx="96"
                    cy="96"
                    r="80"
                    stroke="currentColor"
                    strokeWidth="16"
                    fill="transparent"
                    strokeDasharray="502"
                    initial={{ strokeDashoffset: 502 }}
                    animate={{ strokeDashoffset: 352 }}
                    transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                    className="text-blue-500"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-dark">72%</span>
                  <span className="text-[10px] text-gray uppercase font-bold">Loyalty</span>
                </div>
             </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-primary-light border border-primary/10">
              <p className="text-[10px] text-primary uppercase font-bold mb-1">Top Marketing Source</p>
              <h4 className="text-sm font-black text-dark">Facebook Ads (42%)</h4>
            </div>
            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100">
              <p className="text-[10px] text-blue-500 uppercase font-bold mb-1">Conversion Rate</p>
              <h4 className="text-sm font-black text-dark">4.85% (+0.5%)</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
