import { useState } from 'react';
import { Lightbulb, TrendingUp, TrendingDown, DollarSign, Users, Package, Calendar, Target } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export function BusinessInsights() {
  const [timeRange, setTimeRange] = useState('30d');

  const revenueData = [
    { month: 'Jan', revenue: 45000, cost: 32000, profit: 13000 },
    { month: 'Feb', revenue: 52000, cost: 35000, profit: 17000 },
    { month: 'Mar', revenue: 48000, cost: 33000, profit: 15000 },
    { month: 'Apr', revenue: 61000, cost: 38000, profit: 23000 },
    { month: 'May', revenue: 55000, cost: 36000, profit: 19000 },
    { month: 'Jun', revenue: 67000, cost: 40000, profit: 27000 },
  ];

  const performanceData = [
    { metric: 'Sales Growth', value: 85 },
    { metric: 'Customer Satisfaction', value: 92 },
    { metric: 'Inventory Efficiency', value: 78 },
    { metric: 'Profit Margin', value: 88 },
    { metric: 'Market Share', value: 75 },
  ];

  const productPerformance = [
    { product: 'Product A', sales: 1250, growth: 18, revenue: 124500 },
    { product: 'Product B', sales: 980, growth: -5, revenue: 98000 },
    { product: 'Product C', sales: 1450, growth: 24, revenue: 145000 },
    { product: 'Product D', sales: 720, growth: 12, revenue: 72000 },
    { product: 'Product E', sales: 890, growth: -8, revenue: 89000 },
  ];

  const insights = [
    {
      title: 'Strong Growth Trend',
      description: 'Revenue has increased by 24% over the last quarter, driven primarily by Product C performance.',
      impact: 'positive',
      icon: TrendingUp,
      metric: '+24%',
    },
    {
      title: 'Product B Declining',
      description: 'Product B sales have dropped by 5%. Consider promotional campaigns or product improvements.',
      impact: 'negative',
      icon: TrendingDown,
      metric: '-5%',
    },
    {
      title: 'High Customer Retention',
      description: 'Customer retention rate is at 92%, indicating strong product-market fit and satisfaction.',
      impact: 'positive',
      icon: Users,
      metric: '92%',
    },
    {
      title: 'Seasonal Opportunity',
      description: 'Historical data shows 35% increase in June-July. Prepare inventory for seasonal surge.',
      impact: 'neutral',
      icon: Calendar,
      metric: '+35%',
    },
  ];

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'positive':
        return 'from-emerald-500 to-teal-500';
      case 'negative':
        return 'from-rose-500 to-pink-500';
      case 'neutral':
        return 'from-blue-500 to-cyan-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getImpactBg = (impact: string) => {
    switch (impact) {
      case 'positive':
        return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
      case 'negative':
        return 'bg-rose-500/10 border-rose-500/20 text-rose-400';
      case 'neutral':
        return 'bg-blue-500/10 border-blue-500/20 text-blue-400';
      default:
        return 'bg-gray-500/10 border-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Business Insights</h1>
            <p className="text-gray-400">Comprehensive analytics and actionable insights</p>
          </div>
          <div className="flex items-center gap-2">
            {['7d', '30d', '90d', '1y'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  timeRange === range
                    ? 'bg-blue-500/20 text-blue-400 border-2 border-blue-500/50'
                    : 'bg-gray-900/50 text-gray-400 border border-white/10 hover:border-white/20'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Revenue', value: '$328K', change: '+18%', icon: DollarSign, color: 'from-blue-500 to-cyan-500' },
            { label: 'Total Sales', value: '5,290', change: '+12%', icon: Package, color: 'from-cyan-500 to-teal-500' },
            { label: 'Avg. Order Value', value: '$62', change: '+8%', icon: TrendingUp, color: 'from-teal-500 to-emerald-500' },
            { label: 'Customer Growth', value: '+1,234', change: '+24%', icon: Users, color: 'from-emerald-500 to-green-500' },
          ].map((stat, index) => (
            <div
              key={index}
              className="relative group animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-10 rounded-2xl blur-xl group-hover:opacity-20 transition-opacity`}></div>
              <div className="relative bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} opacity-10 flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-emerald-400 text-sm font-medium">{stat.change}</div>
                </div>
                <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
            <h3 className="text-xl font-semibold text-white mb-6">Revenue & Profit Analysis</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="month" stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
                <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fill="url(#colorRevenue)"
                  name="Revenue"
                />
                <Area
                  type="monotone"
                  dataKey="profit"
                  stroke="#10b981"
                  strokeWidth={3}
                  fill="url(#colorProfit)"
                  name="Profit"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <h3 className="text-xl font-semibold text-white mb-6">Performance Metrics</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={performanceData}>
                <PolarGrid stroke="#ffffff20" />
                <PolarAngleAxis dataKey="metric" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
                <Radar
                  name="Performance"
                  dataKey="value"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-600">
          <h3 className="text-xl font-semibold text-white mb-6">Product Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left py-4 px-4 text-sm font-medium text-gray-400">Product</th>
                  <th className="text-right py-4 px-4 text-sm font-medium text-gray-400">Sales</th>
                  <th className="text-right py-4 px-4 text-sm font-medium text-gray-400">Growth</th>
                  <th className="text-right py-4 px-4 text-sm font-medium text-gray-400">Revenue</th>
                  <th className="text-right py-4 px-4 text-sm font-medium text-gray-400">Action</th>
                </tr>
              </thead>
              <tbody>
                {productPerformance.map((product, index) => (
                  <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center">
                          <Package className="w-5 h-5 text-blue-400" />
                        </div>
                        <span className="text-white font-medium">{product.product}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right text-gray-300">{product.sales}</td>
                    <td className="py-4 px-4 text-right">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-sm font-medium ${
                          product.growth > 0
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}
                      >
                        {product.growth > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                        {Math.abs(product.growth)}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right text-gray-300">
                      ${product.revenue.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-gray-400 hover:text-gray-300 text-sm transition-all">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
          <div className="flex items-center gap-2 mb-6">
            <Lightbulb className="w-6 h-6 text-yellow-400" />
            <h2 className="text-2xl font-bold text-white">Key Insights & Recommendations</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {insights.map((insight, index) => (
              <div
                key={index}
                className="relative group"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${getImpactColor(insight.impact)} opacity-5 rounded-2xl blur-xl group-hover:opacity-10 transition-opacity`}></div>
                <div className="relative bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${getImpactColor(insight.impact)} opacity-10 flex items-center justify-center`}>
                      <insight.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-sm font-bold border ${getImpactBg(insight.impact)}`}>
                      {insight.metric}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{insight.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{insight.description}</p>
                  <button className="mt-4 text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-1 transition-colors">
                    Learn More
                    <Target className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
