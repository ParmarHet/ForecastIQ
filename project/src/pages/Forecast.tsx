// import { useState, useEffect } from 'react';
// import { TrendingUp, Filter, Calendar, Package, MapPin, DollarSign, Percent, Sparkles } from 'lucide-react';
// import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
// import { useToast } from '../contexts/ToastContext';
// import { supabase } from '../lib/supabase';
// import { useAuth } from '../contexts/AuthContext';

// interface Dataset {
//   id: string;
//   name: string;
//   created_at: string;
// }

// const COLORS = ['#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

// export function Forecast() {
//   const { user } = useAuth();
//   const { showToast } = useToast();
//   const [datasets, setDatasets] = useState<Dataset[]>([]);
//   const [selectedDataset, setSelectedDataset] = useState('');
//   const [forecastDays, setForecastDays] = useState(30);
//   const [loading, setLoading] = useState(false);
//   const [showResults, setShowResults] = useState(false);

//   const [filters, setFilters] = useState({
//     city: '',
//     product: '',
//     category: '',
//     priceMin: '',
//     priceMax: '',
//     discountMin: '',
//     discountMax: '',
//   });

//   useEffect(() => {
//     fetchDatasets();
//   }, []);

//   const fetchDatasets = async () => {
//     try {
//       const { data, error } = await supabase
//         .from('datasets')
//         .select('id, name, created_at')
//         .eq('user_id', user?.id)
//         .order('created_at', { ascending: false });

//       if (error) throw error;
//       setDatasets(data || []);
//     } catch (error: any) {
//       showToast(error.message || 'Failed to fetch datasets', 'error');
//     }
//   };

//   const generateMockForecast = () => {
//     const days = forecastDays;
//     const data = [];
//     const startDate = new Date();

//     for (let i = 0; i < days; i++) {
//       const date = new Date(startDate);
//       date.setDate(date.getDate() + i);
//       const baseValue = 1000 + Math.random() * 500;
//       const trend = i * 10;
//       const seasonal = Math.sin(i / 7) * 200;

//       data.push({
//         date: date.toISOString().split('T')[0],
//         predicted: Math.round(baseValue + trend + seasonal),
//         confidence_low: Math.round(baseValue + trend + seasonal - 150),
//         confidence_high: Math.round(baseValue + trend + seasonal + 150),
//         historical: i < days / 2 ? Math.round(baseValue + trend + seasonal + (Math.random() - 0.5) * 100) : null,
//       });
//     }

//     return data;
//   };

//   const generateCategoryData = () => {
//     return [
//       { name: 'Electronics', value: 35, growth: '+12%' },
//       { name: 'Clothing', value: 25, growth: '+8%' },
//       { name: 'Food', value: 20, growth: '+15%' },
//       { name: 'Home', value: 15, growth: '+5%' },
//       { name: 'Other', value: 5, growth: '+3%' },
//     ];
//   };

//   const generateCityData = () => {
//     return [
//       { city: 'New York', sales: 12500, forecast: 14200 },
//       { city: 'Los Angeles', sales: 10800, forecast: 12100 },
//       { city: 'Chicago', sales: 9200, forecast: 10500 },
//       { city: 'Houston', sales: 8500, forecast: 9800 },
//       { city: 'Phoenix', sales: 7300, forecast: 8600 },
//     ];
//   };

//   const handleForecast = async () => {
//     if (!selectedDataset) {
//       showToast('Please select a dataset', 'warning');
//       return;
//     }

//     setLoading(true);

//     setTimeout(() => {
//       setShowResults(true);
//       setLoading(false);
//       showToast('Forecast generated successfully!', 'success');
//     }, 2000);
//   };

//   const forecastData = generateMockForecast();
//   const categoryData = generateCategoryData();
//   const cityData = generateCityData();

//   return (
//     <div className="min-h-screen bg-gray-950">
//       <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 pointer-events-none"></div>

//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
//           <h1 className="text-4xl font-bold text-white mb-2">Demand Forecast</h1>
//           <p className="text-gray-400">Generate predictions with custom filters</p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
//           <div className="lg:col-span-3 bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
//             <div className="flex items-center gap-2 mb-6">
//               <Filter className="w-5 h-5 text-blue-400" />
//               <h2 className="text-xl font-semibold text-white">Forecast Parameters</h2>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">Select Dataset</label>
//                 <select
//                   value={selectedDataset}
//                   onChange={(e) => setSelectedDataset(e.target.value)}
//                   className="w-full px-4 py-3 bg-gray-950/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
//                 >
//                   <option value="">Choose a dataset...</option>
//                   {datasets.map((dataset) => (
//                     <option key={dataset.id} value={dataset.id}>
//                       {dataset.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">Forecast Duration</label>
//                 <div className="grid grid-cols-5 gap-2">
//                   {[7, 15, 30, 60, 90].map((days) => (
//                     <button
//                       key={days}
//                       onClick={() => setForecastDays(days)}
//                       className={`px-3 py-3 rounded-lg text-sm font-medium transition-all ${
//                         forecastDays === days
//                           ? 'bg-blue-500/20 text-blue-400 border-2 border-blue-500/50'
//                           : 'bg-gray-950/50 text-gray-400 border border-white/10 hover:border-white/20'
//                       }`}
//                     >
//                       {days}d
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div className="border-t border-white/5 pt-6 mb-6">
//               <h3 className="text-lg font-semibold text-white mb-4">Optional Filters</h3>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
//                     <MapPin className="w-4 h-4" />
//                     City
//                   </label>
//                   <input
//                     type="text"
//                     value={filters.city}
//                     onChange={(e) => setFilters({ ...filters, city: e.target.value })}
//                     placeholder="e.g., New York"
//                     className="w-full px-4 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
//                     <Package className="w-4 h-4" />
//                     Product
//                   </label>
//                   <input
//                     type="text"
//                     value={filters.product}
//                     onChange={(e) => setFilters({ ...filters, product: e.target.value })}
//                     placeholder="e.g., Product A"
//                     className="w-full px-4 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
//                     <Filter className="w-4 h-4" />
//                     Category
//                   </label>
//                   <input
//                     type="text"
//                     value={filters.category}
//                     onChange={(e) => setFilters({ ...filters, category: e.target.value })}
//                     placeholder="e.g., Electronics"
//                     className="w-full px-4 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
//                     <DollarSign className="w-4 h-4" />
//                     Price Range
//                   </label>
//                   <div className="flex gap-2">
//                     <input
//                       type="number"
//                       value={filters.priceMin}
//                       onChange={(e) => setFilters({ ...filters, priceMin: e.target.value })}
//                       placeholder="Min"
//                       className="w-full px-3 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
//                     />
//                     <input
//                       type="number"
//                       value={filters.priceMax}
//                       onChange={(e) => setFilters({ ...filters, priceMax: e.target.value })}
//                       placeholder="Max"
//                       className="w-full px-3 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
//                     <Percent className="w-4 h-4" />
//                     Discount Range
//                   </label>
//                   <div className="flex gap-2">
//                     <input
//                       type="number"
//                       value={filters.discountMin}
//                       onChange={(e) => setFilters({ ...filters, discountMin: e.target.value })}
//                       placeholder="Min %"
//                       className="w-full px-3 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
//                     />
//                     <input
//                       type="number"
//                       value={filters.discountMax}
//                       onChange={(e) => setFilters({ ...filters, discountMax: e.target.value })}
//                       placeholder="Max %"
//                       className="w-full px-3 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <button
//               onClick={handleForecast}
//               disabled={loading}
//               className="w-full py-3 px-4 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-[1.02] shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
//             >
//               {loading ? (
//                 <>
//                   <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//                   Generating Forecast...
//                 </>
//               ) : (
//                 <>
//                   <Sparkles className="w-5 h-5" />
//                   Generate Forecast
//                 </>
//               )}
//             </button>
//           </div>

//           <div className="space-y-4">
//             <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
//               <Calendar className="w-8 h-8 text-blue-400 mb-3" />
//               <div className="text-3xl font-bold text-white mb-1">{forecastDays}</div>
//               <div className="text-sm text-gray-400">Days Forecast</div>
//             </div>

//             <div className="bg-gradient-to-br from-cyan-500/10 to-teal-500/10 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
//               <TrendingUp className="w-8 h-8 text-cyan-400 mb-3" />
//               <div className="text-3xl font-bold text-white mb-1">94%</div>
//               <div className="text-sm text-gray-400">Accuracy Rate</div>
//             </div>
//           </div>
//         </div>

//         {showResults && (
//           <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
//             <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
//               <h3 className="text-xl font-semibold text-white mb-6">Demand Forecast Over Time</h3>
//               <ResponsiveContainer width="100%" height={400}>
//                 <AreaChart data={forecastData}>
//                   <defs>
//                     <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
//                       <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
//                       <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
//                     </linearGradient>
//                   </defs>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
//                   <XAxis dataKey="date" stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
//                   <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
//                   <Tooltip
//                     contentStyle={{
//                       backgroundColor: '#1f2937',
//                       border: '1px solid rgba(255,255,255,0.1)',
//                       borderRadius: '12px',
//                       color: '#fff',
//                     }}
//                   />
//                   <Legend />
//                   <Area
//                     type="monotone"
//                     dataKey="predicted"
//                     stroke="#3b82f6"
//                     strokeWidth={3}
//                     fill="url(#colorPredicted)"
//                     name="Predicted Sales"
//                   />
//                   {forecastData[0].historical && (
//                     <Line
//                       type="monotone"
//                       dataKey="historical"
//                       stroke="#10b981"
//                       strokeWidth={2}
//                       dot={{ fill: '#10b981', r: 4 }}
//                       name="Historical"
//                     />
//                   )}
//                 </AreaChart>
//               </ResponsiveContainer>
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//               <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
//                 <h3 className="text-xl font-semibold text-white mb-6">Sales by Category</h3>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <PieChart>
//                     <Pie
//                       data={categoryData}
//                       cx="50%"
//                       cy="50%"
//                       labelLine={false}
//                       label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
//                       outerRadius={100}
//                       fill="#8884d8"
//                       dataKey="value"
//                     >
//                       {categoryData.map((entry, index) => (
//                         <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                       ))}
//                     </Pie>
//                     <Tooltip
//                       contentStyle={{
//                         backgroundColor: '#1f2937',
//                         border: '1px solid rgba(255,255,255,0.1)',
//                         borderRadius: '12px',
//                         color: '#fff',
//                       }}
//                     />
//                   </PieChart>
//                 </ResponsiveContainer>
//                 <div className="mt-4 space-y-2">
//                   {categoryData.map((cat, index) => (
//                     <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-gray-950/50">
//                       <div className="flex items-center gap-2">
//                         <div
//                           className="w-3 h-3 rounded-full"
//                           style={{ backgroundColor: COLORS[index % COLORS.length] }}
//                         ></div>
//                         <span className="text-gray-300 text-sm">{cat.name}</span>
//                       </div>
//                       <span className="text-emerald-400 text-sm font-medium">{cat.growth}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
//                 <h3 className="text-xl font-semibold text-white mb-6">Sales by City</h3>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <BarChart data={cityData}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
//                     <XAxis dataKey="city" stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
//                     <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
//                     <Tooltip
//                       contentStyle={{
//                         backgroundColor: '#1f2937',
//                         border: '1px solid rgba(255,255,255,0.1)',
//                         borderRadius: '12px',
//                         color: '#fff',
//                       }}
//                     />
//                     <Legend />
//                     <Bar dataKey="sales" fill="#10b981" name="Current Sales" radius={[8, 8, 0, 0]} />
//                     <Bar dataKey="forecast" fill="#3b82f6" name="Forecasted Sales" radius={[8, 8, 0, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               {[
//                 { label: 'Total Predicted Sales', value: '1.2M', change: '+18%', color: 'from-blue-500 to-cyan-500' },
//                 { label: 'Average Daily Sales', value: '42K', change: '+12%', color: 'from-cyan-500 to-teal-500' },
//                 { label: 'Peak Day Forecast', value: '68K', change: '+25%', color: 'from-teal-500 to-emerald-500' },
//               ].map((stat, index) => (
//                 <div key={index} className="relative group">
//                   <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-10 rounded-2xl blur-xl group-hover:opacity-20 transition-opacity`}></div>
//                   <div className="relative bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all">
//                     <div className="text-gray-400 text-sm mb-2">{stat.label}</div>
//                     <div className="flex items-end justify-between">
//                       <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
//                         {stat.value}
//                       </div>
//                       <div className="text-emerald-400 text-sm font-medium">{stat.change}</div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }













































































import { useState, useEffect } from 'react';
import { TrendingUp, Filter, Calendar, Package, MapPin, DollarSign, Percent, Sparkles } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useToast } from '../contexts/ToastContext';
import { supabase } from '../lib/supabase';
import apiFetch from '../lib/api';
import { useAuth } from '../contexts/AuthContext';

interface Dataset {
  id: string;
  name: string;
  created_at: string;
}

const COLORS = ['#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export function Forecast() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [selectedDataset, setSelectedDataset] = useState('');
  const [forecastDays, setForecastDays] = useState(30);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    city: '',
    product: '',
    category: '',
    priceMin: '',
    priceMax: '',
    discountMin: '',
    discountMax: '',
  });

  const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'];
  const products = ['Smartphone X', 'T-Shirt Y', 'Snack Z', 'Chair A', 'Laptop B', 'Jeans C', 'Drink D'];
  const categories = ['Electronics', 'Clothing', 'Food', 'Home'];

  useEffect(() => {
    fetchDatasets();
  }, []);

  const fetchDatasets = async () => {
    try {
      const { data, error } = await supabase
        .from('datasets')
        .select('id, name, created_at')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDatasets(data || []);
    } catch (error: any) {
      showToast(error.message || 'Failed to fetch datasets', 'error');
    }
  };

  const generateMockForecast = () => {
    const days = forecastDays;
    const data = [];
    const startDate = new Date();

    for (let i = 0; i < days; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const baseValue = 1000 + Math.random() * 500;
      const trend = i * 10;
      const seasonal = Math.sin(i / 7) * 200;

      data.push({
        date: date.toISOString().split('T')[0],
        predicted: Math.round(baseValue + trend + seasonal),
        confidence_low: Math.round(baseValue + trend + seasonal - 150),
        confidence_high: Math.round(baseValue + trend + seasonal + 150),
        historical: i < days / 2 ? Math.round(baseValue + trend + seasonal + (Math.random() - 0.5) * 100) : null,
      });
    }

    return data;
  };

  const generateCategoryData = () => {
    return [
      { name: 'Electronics', value: 35, growth: '+12%' },
      { name: 'Clothing', value: 25, growth: '+8%' },
      { name: 'Food', value: 20, growth: '+15%' },
      { name: 'Home', value: 15, growth: '+5%' },
      { name: 'Other', value: 5, growth: '+3%' },
    ];
  };

  const generateCityData = () => {
    return [
      { city: 'New York', sales: 12500, forecast: 14200 },
      { city: 'Los Angeles', sales: 10800, forecast: 12100 },
      { city: 'Chicago', sales: 9200, forecast: 10500 },
      { city: 'Houston', sales: 8500, forecast: 9800 },
      { city: 'Phoenix', sales: 7300, forecast: 8600 },
    ];
  };

  const handleForecast = async () => {
    if (!selectedDataset) {
      showToast('Please select a dataset', 'warning');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        dataset_id: selectedDataset,
        forecast_days: forecastDays,
        filters,
      };

      const { data, error, status } = await apiFetch('/forecast', { json: payload });

      if (error) {
        showToast(error.message || 'Failed to generate forecast', 'error');
        setLoading(false);
        return;
      }

      // If backend returns a processing response, we show processing state.
      if (status === 202 || (data && data.status === 'processing')) {
        showToast('Forecast request accepted. Processing...', 'success');
        setShowResults(true);
      } else {
        showToast('Forecast generated successfully!', 'success');
        setShowResults(true);
        // Optionally you could set results into state here if backend returned them
      }
    } catch (err: any) {
      showToast(err.message || 'Failed to generate forecast', 'error');
    } finally {
      setLoading(false);
    }
  };

  const forecastData = generateMockForecast();
  const categoryData = generateCategoryData();
  const cityData = generateCityData();

  return (
    <div className="min-h-screen bg-gray-950 overflow-hidden relative">
      {/* Background Animation: Data Constellation */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-cyan-500/5 to-teal-500/10 pointer-events-none"></div>
      <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none">
        {/* Nodes */}
        <circle cx="10%" cy="20%" r="6" fill="#3B82F6" className="animate-pulseConstellation" style={{ animationDelay: '0s' }} />
        <circle cx="80%" cy="30%" r="5" fill="#06B6D4" className="animate-pulseConstellation" style={{ animationDelay: '0.5s' }} />
        <circle cx="50%" cy="60%" r="7" fill="#14B8A6" className="animate-pulseConstellation" style={{ animationDelay: '1s' }} />
        <circle cx="20%" cy="70%" r="5" fill="#3B82F6" className="animate-pulseConstellation" style={{ animationDelay: '1.5s' }} />
        <circle cx="70%" cy="10%" r="6" fill="#06B6D4" className="animate-pulseConstellation" style={{ animationDelay: '2s' }} />
        {/* Connections */}
        <path
          d="M10% 20% L80% 30%"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="1"
          strokeOpacity="0.3"
          className="animate-connectConstellation"
          style={{ animationDelay: '0.2s' }}
        />
        <path
          d="M50% 60% L20% 70%"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="1"
          strokeOpacity="0.3"
          className="animate-connectConstellation"
          style={{ animationDelay: '0.7s' }}
        />
        <path
          d="M80% 30% L70% 10%"
          fill="none"
          stroke="#14B8A6"
          strokeWidth="1"
          strokeOpacity="0.3"
          className="animate-connectConstellation"
          style={{ animationDelay: '1.2s' }}
        />
        {/* Glow Effects */}
        <circle cx="10%" cy="20%" r="10" fill="url(#glowGradient)" className="animate-glowEffect" />
        <circle cx="80%" cy="30%" r="8" fill="url(#glowGradient)" className="animate-glowEffect" style={{ animationDelay: '0.5s' }} />
        <circle cx="50%" cy="60%" r="9" fill="url(#glowGradient)" className="animate-glowEffect" style={{ animationDelay: '1s' }} />
        <defs>
          <radialGradient id="glowGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: '#3B82F6', stopOpacity: 0.2 }} />
            <stop offset="100%" style={{ stopColor: '#3B82F6', stopOpacity: 0 }} />
          </radialGradient>
        </defs>
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 1. Hero Section */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">Generate Your Demand Forecast</h1>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto">Predict sales with precision using AI-powered analytics.</p>
        </div>

        {/* 2. Forecast Parameters */}
        <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Filter className="w-5 h-5 text-blue-400 animate-pulseConstellation" />
            <h2 className="text-xl font-semibold text-white">Set Up Your Forecast</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Dataset</label>
              <select
                value={selectedDataset}
                onChange={(e) => setSelectedDataset(e.target.value)}
                className="w-full px-4 py-3 bg-gray-950/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                aria-label="Select a dataset"
              >
                <option value="">Choose a dataset...</option>
                {datasets.map((dataset) => (
                  <option key={dataset.id} value={dataset.id}>
                    {dataset.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Forecast Duration</label>
              <div className="grid grid-cols-5 gap-2">
                {[7, 15, 30, 60, 90].map((days) => (
                  <button
                    key={days}
                    onClick={() => setForecastDays(days)}
                    className={`px-3 py-3 rounded-lg text-sm font-medium transition-all ${
                      forecastDays === days
                        ? 'bg-blue-500/20 text-blue-400 border-2 border-blue-500/50'
                        : 'bg-gray-950/50 text-gray-200 border border-white/10'
                    }`}
                    aria-label={`Forecast for ${days} days`}
                  >
                    {days}d
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-6 mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-gray-200 hover:text-blue-400 transition-all"
              aria-label={showFilters ? 'Hide filters' : 'Show filters'}
            >
              <Filter className="w-4 h-4 animate-pulseConstellation" />
              <span>{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
            </button>
            {showFilters && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 animate-growIn">
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4 animate-pulseConstellation" />
                    City
                  </label>
                  <select
                    value={filters.city}
                    onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                    className="w-full px-4 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    aria-label="Filter by city"
                  >
                    <option value="">All Cities</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2 flex items-center gap-2">
                    <Package className="w-4 h-4 animate-pulseConstellation" />
                    Product
                  </label>
                  <select
                    value={filters.product}
                    onChange={(e) => setFilters({ ...filters, product: e.target.value })}
                    className="w-full px-4 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    aria-label="Filter by product"
                  >
                    <option value="">All Products</option>
                    {products.map((product) => (
                      <option key={product} value={product}>
                        {product}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2 flex items-center gap-2">
                    <Filter className="w-4 h-4 animate-pulseConstellation" />
                    Category
                  </label>
                  <select
                    value={filters.category}
                    onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                    className="w-full px-4 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    aria-label="Filter by category"
                  >
                    <option value="">All Categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 animate-pulseConstellation" />
                    Price Range
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={filters.priceMin}
                      onChange={(e) => setFilters({ ...filters, priceMin: e.target.value })}
                      placeholder="Min ($)"
                      className="w-full px-3 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      aria-label="Minimum price filter"
                    />
                    <input
                      type="number"
                      value={filters.priceMax}
                      onChange={(e) => setFilters({ ...filters, priceMax: e.target.value })}
                      placeholder="Max ($)"
                      className="w-full px-3 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      aria-label="Maximum price filter"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2 flex items-center gap-2">
                    <Percent className="w-4 h-4 animate-pulseConstellation" />
                    Discount Range
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={filters.discountMin}
                      onChange={(e) => setFilters({ ...filters, discountMin: e.target.value })}
                      placeholder="Min (%)"
                      className="w-full px-3 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      aria-label="Minimum discount filter"
                    />
                    <input
                      type="number"
                      value={filters.discountMax}
                      onChange={(e) => setFilters({ ...filters, discountMax: e.target.value })}
                      placeholder="Max (%)"
                      className="w-full px-3 py-2.5 bg-gray-950/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      aria-label="Maximum discount filter"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleForecast}
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 relative overflow-hidden"
            aria-label="Generate forecast"
          >
            {loading && (
              <div className="absolute inset-0 bg-blue-500/20 animate-processWave pointer-events-none"></div>
            )}
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Processing Forecast...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 animate-pulseConstellation" />
                Run Forecast
              </>
            )}
          </button>
        </div>

        {showResults && (
          <div className="space-y-12">
            {/* Results: Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { label: 'Projected Total Sales', value: '1.2M', change: '+18%', color: 'from-blue-500 to-cyan-500' },
                { label: 'Average Daily Sales', value: '42K', change: '+12%', color: 'from-cyan-500 to-teal-500' },
                { label: 'Forecast Confidence', value: '94%', change: '+5%', color: 'from-teal-500 to-emerald-500' },
              ].map((stat, index) => (
                <div key={index} className="relative group animate-growIn" style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-10 rounded-2xl blur-xl animate-chartPulse`}></div>
                  <div className="relative bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 transition-all">
                    <div className="text-gray-200 text-sm mb-2">{stat.label}</div>
                    <div className="flex items-end justify-between">
                      <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                        {stat.value}
                      </div>
                      <div className="text-emerald-400 text-sm font-medium">{stat.change}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Results: Demand Forecast Chart */}
            <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 relative overflow-hidden animate-growIn">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 animate-chartPulse pointer-events-none"></div>
              <h3 className="text-xl font-semibold text-white mb-6">Sales Forecast Trend</h3>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={forecastData}>
                  <defs>
                    <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorHistorical" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis dataKey="date" stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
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
                    dataKey="predicted"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    fill="url(#colorPredicted)"
                    name="Predicted Sales"
                    className="animate-growIn"
                  />
                  {forecastData[0].historical && (
                    <Area
                      type="monotone"
                      dataKey="historical"
                      stroke="#10b981"
                      strokeWidth={3}
                      fill="url(#colorHistorical)"
                      name="Historical Sales"
                      className="animate-growIn"
                      style={{ animationDelay: '0.2s' }}
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Results: Category and City Breakdowns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 relative overflow-hidden animate-growIn">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 animate-chartPulse pointer-events-none"></div>
                <h3 className="text-xl font-semibold text-white mb-6">Sales by Category</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      // label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      className="animate-growIn"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1f2937',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px',
                        color: '#fff',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {categoryData.map((cat, index) => (
                    <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-gray-950/50">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        ></div>
                        <span className="text-gray-200 text-sm">{cat.name}</span>
                      </div>
                      <span className="text-emerald-400 text-sm font-medium">{cat.growth}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 relative overflow-hidden animate-growIn">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 animate-chartPulse pointer-events-none"></div>
                <h3 className="text-xl font-semibold text-white mb-6">Sales by City</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={cityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                    <XAxis dataKey="city" stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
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
                    <Bar dataKey="sales" fill="#10b981" name="Current Sales" radius={[8, 8, 0, 0]} className="animate-growIn" />
                    <Bar dataKey="forecast" fill="#3b82f6" name="Forecasted Sales" radius={[8, 8, 0, 0]} className="animate-growIn" style={{ animationDelay: '0.2s' }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulseConstellation {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.4); opacity: 1; }
        }
        @keyframes connectConstellation {
          0%, 100% { strokeOpacity: 0.2; }
          50% { strokeOpacity: 0.5; }
        }
        @keyframes glowEffect {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        @keyframes chartPulse {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.2; }
        }
        @keyframes processWave {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes growIn {
          0% { transform: scale(0.95); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-pulseConstellation {
          animation: pulseConstellation 4s ease-in-out infinite;
        }
        .animate-connectConstellation {
          animation: connectConstellation 5s ease-in-out infinite;
        }
        .animate-glowEffect {
          animation: glowEffect 3s ease-in-out infinite;
        }
        .animate-chartPulse {
          animation: chartPulse 4s ease-in-out infinite;
        }
        .animate-processWave {
          animation: processWave 2s linear infinite;
        }
        .animate-growIn {
          animation: growIn 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}