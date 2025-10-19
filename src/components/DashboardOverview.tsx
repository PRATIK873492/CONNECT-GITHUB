import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Globe, AlertTriangle, FileCheck, Activity, TrendingUp, TrendingDown, ArrowUpRight, Download, RefreshCw, Upload, HelpCircle, Info } from 'lucide-react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import AnimatedCounter from './AnimatedCounter';

const DashboardOverview = () => {
  const kpiCards = [
    {
      title: 'Compliant Regions',
      value: 47,
      change: '+3 this month',
      percentage: '+6.4%',
      trend: 'up',
      icon: Globe,
      color: 'text-teal-700 dark:text-teal-400',
      bgColor: 'bg-teal-50 dark:bg-teal-950/30',
      description: 'Number of jurisdictions where you\'re actively monitoring compliance'
    },
    {
      title: 'Pending Updates',
      value: 12,
      change: '5 fewer than last week',
      percentage: '-29%',
      trend: 'down',
      icon: RefreshCw,
      color: 'text-amber-700 dark:text-amber-400',
      bgColor: 'bg-amber-50 dark:bg-amber-950/30',
      description: 'Regulatory changes that need your review'
    },
    {
      title: 'High-Risk Alerts',
      value: 8,
      change: '+2 new this week',
      percentage: '+33%',
      trend: 'up',
      icon: AlertTriangle,
      color: 'text-red-700 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-950/30',
      description: 'Critical compliance issues requiring immediate attention'
    },
    {
      title: 'Active APIs',
      value: 24,
      change: 'Running perfectly',
      percentage: '100%',
      trend: 'neutral',
      icon: Activity,
      color: 'text-blue-700 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-950/30',
      description: 'All API endpoints are operational with 99.9% uptime'
    }
  ];

  const regulationUpdateData = [
    { month: 'Apr', updates: 45, alerts: 12 },
    { month: 'May', updates: 52, alerts: 18 },
    { month: 'Jun', updates: 48, alerts: 15 },
    { month: 'Jul', updates: 61, alerts: 22 },
    { month: 'Aug', updates: 55, alerts: 19 },
    { month: 'Sep', updates: 67, alerts: 25 },
    { month: 'Oct', updates: 73, alerts: 28 }
  ];

  const riskDistributionData = [
    { name: 'KYC', value: 28, color: '#3b82f6' },
    { name: 'AML', value: 35, color: '#0d9488' },
    { name: 'Privacy', value: 22, color: '#f59e0b' },
    { name: 'Payments', value: 15, color: '#8b5cf6' }
  ];

  const topRegionsData = [
    { region: 'European Union', changes: 156, risk: 'High', trend: '+12%', flag: '🇪🇺' },
    { region: 'United States', changes: 142, risk: 'Medium', trend: '+8%', flag: '🇺🇸' },
    { region: 'United Kingdom', changes: 98, risk: 'Medium', trend: '+15%', flag: '🇬🇧' },
    { region: 'India', changes: 87, risk: 'High', trend: '+23%', flag: '🇮🇳' },
    { region: 'Singapore', changes: 65, risk: 'Low', trend: '+5%', flag: '🇸🇬' },
    { region: 'Australia', changes: 54, risk: 'Low', trend: '+7%', flag: '🇦🇺' }
  ];

  const complianceTrendData = [
    { month: 'Apr', score: 82 },
    { month: 'May', score: 85 },
    { month: 'Jun', score: 83 },
    { month: 'Jul', score: 88 },
    { month: 'Aug', score: 90 },
    { month: 'Sep', score: 92 },
    { month: 'Oct', score: 94 }
  ];

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-1"
      >
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">
          Dashboard Overview
        </h2>
        <p className="text-base text-slate-600 dark:text-slate-400">
          Here's what's happening with your global compliance monitoring today
        </p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpiCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.3 }}
            >
              <Card className="natural-card hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">
                          {card.title}
                        </CardTitle>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <HelpCircle className="h-3.5 w-3.5 text-slate-400" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="text-xs max-w-xs">{card.description}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </div>
                    <div className={`p-2.5 rounded-xl ${card.bgColor}`}>
                      <Icon className={`h-5 w-5 ${card.color}`} />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-3xl font-semibold text-slate-900 dark:text-white">
                      <AnimatedCounter value={card.value} duration={1.2} />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                        {card.trend === 'up' && <TrendingUp className="h-4 w-4 text-teal-600" />}
                        {card.trend === 'down' && <TrendingDown className="h-4 w-4 text-teal-600" />}
                        <span>{card.change}</span>
                      </div>
                      <Badge variant="outline" className="font-medium">
                        {card.percentage}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Info Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex items-start gap-3 p-4 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30"
      >
        <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-blue-900 dark:text-blue-200">
            Quick Tip
          </p>
          <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
            You can generate a comprehensive compliance report by clicking the button above. It'll include all recent updates and risk assessments.
          </p>
        </div>
        <Button size="sm" variant="outline" className="flex-shrink-0 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/30">
          <FileCheck className="h-4 w-4 mr-2" />
          Generate Now
        </Button>
      </motion.div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Regulation Updates Timeline */}
        <Card className="lg:col-span-2 natural-card">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-lg font-semibold">Regulation Updates Over Time</CardTitle>
                <CardDescription>Tracking changes over the past 7 months</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="rounded-lg">
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={regulationUpdateData}>
                <defs>
                  <linearGradient id="colorUpdates" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAlerts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="updates"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorUpdates)"
                />
                <Area
                  type="monotone"
                  dataKey="alerts"
                  stroke="#0d9488"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorAlerts)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Risk Distribution */}
        <Card className="natural-card">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Risk by Category</CardTitle>
            <CardDescription>How compliance areas break down</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={riskDistributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={85}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {riskDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Regions */}
        <Card className="natural-card">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Most Active Regions</CardTitle>
            <CardDescription>Where regulatory changes are happening most</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topRegionsData.map((region, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-2xl">{region.flag}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{region.region}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{region.changes} changes tracked</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="outline"
                      className={
                        region.risk === 'High' ? 'border-red-300 text-red-700 bg-red-50 dark:bg-red-950/20 dark:text-red-400' :
                        region.risk === 'Medium' ? 'border-amber-300 text-amber-700 bg-amber-50 dark:bg-amber-950/20 dark:text-amber-400' :
                        'border-teal-300 text-teal-700 bg-teal-50 dark:bg-teal-950/20 dark:text-teal-400'
                      }
                    >
                      {region.risk}
                    </Badge>
                    <span className="text-sm font-medium text-teal-600 dark:text-teal-400 min-w-[3rem] text-right">
                      {region.trend}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Compliance Score Trend */}
        <Card className="natural-card">
          <CardHeader>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <CardTitle className="text-lg font-semibold">Your Compliance Score</CardTitle>
                <Badge className="bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400 border-0">
                  Trending up
                </Badge>
              </div>
              <CardDescription>Score has improved by 12 points since April</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={complianceTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis domain={[70, 100]} stroke="#64748b" fontSize={12} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#0d9488"
                  strokeWidth={3}
                  dot={{ fill: '#0d9488', r: 5, strokeWidth: 2, stroke: '#fff' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="natural-card subtle-gradient">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Common Tasks</CardTitle>
          <CardDescription>Things you might want to do next</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: FileCheck, label: 'Generate Report', desc: 'Create audit docs' },
              { icon: Globe, label: 'Compare Regulations', desc: 'Side by side' },
              { icon: Upload, label: 'Upload Documents', desc: 'Add compliance files' },
              { icon: AlertTriangle, label: 'Custom Alerts', desc: 'Set up notifications' }
            ].map((action, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + idx * 0.08 }}
              >
                <Button
                  variant="outline"
                  className="h-auto w-full flex flex-col items-start gap-2 p-4 text-left hover:bg-white dark:hover:bg-slate-800 transition-colors"
                >
                  <action.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{action.label}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{action.desc}</p>
                  </div>
                </Button>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardOverview;
