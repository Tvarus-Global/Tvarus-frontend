"use client";

import React from "react";
import { Users, Building2, TrendingUp, DollarSign, Activity, CalendarDays } from "lucide-react";

export default function TvarusDashboardAnalyticsView() {
  const stats = [
    {
      label: "Total Partner Hospitals",
      value: "148",
      change: "+12% this month",
      icon: Building2,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Active Patients",
      value: "3,250",
      change: "+8% this month",
      icon: Users,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      label: "Total Revenue (Global)",
      value: "$1.2M",
      change: "+15% this quarter",
      icon: DollarSign,
      color: "bg-amber-100 text-amber-600",
    },
    {
      label: "Treatment Success Rate",
      value: "98.5%",
      change: "+0.5% vs last year",
      icon: Activity,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div className="flex-1 bg-gray-50 pb-12">
      <div className="bg-white border-b border-gray-200 pt-6 pb-6 px-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <TrendingUp className="text-primary-600" size={32} />
            Analytics Overview
          </h1>
          <p className="text-gray-500 mt-2">
            High-level metrics and performance indicators for TVARUS Global.
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl ${stat.color}`}>
                    <Icon size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-gray-500 text-sm font-medium mb-1">
                    {stat.label}
                  </h3>
                  <p className="text-3xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </p>
                  <p className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                    <TrendingUp size={12} /> {stat.change}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm h-80 flex flex-col">
            <h3 className="font-bold text-gray-900 mb-4">Patient Referrals (YTD)</h3>
            <div className="flex-1 flex items-center justify-center bg-gray-50 rounded-xl border border-gray-100 border-dashed">
              <p className="text-gray-400 font-medium">Chart visualization here</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm h-80 flex flex-col">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <CalendarDays size={18} className="text-gray-400" />
              Recent Global Activities
            </h3>
            <div className="flex-1 overflow-y-auto space-y-4">
              {[
                "Apollo Hospital joined the network.",
                "Patient MS-102 treatment finalized at Max Healthcare.",
                "New doctor onboarded: Dr. Sarah Jenkins (Cardiology).",
                "Revenue settlement processed for Q1.",
              ].map((activity, i) => (
                <div key={i} className="flex gap-3 items-start pb-4 border-b border-gray-50 last:border-0">
                  <div className="w-2 h-2 mt-2 rounded-full bg-primary-400 shrink-0" />
                  <p className="text-sm text-gray-600">{activity}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
