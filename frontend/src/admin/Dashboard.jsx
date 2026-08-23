import { useEffect, useState } from 'react';
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import api from '../api/axios';
import { Activity, TrendingUp, Package, AlertTriangle, RefreshCw, ShoppingBag, CheckCircle2, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const MONTHLY_GOAL = 10000;

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [insights, setInsights] = useState('');
  const [loading, setLoading] = useState(true);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [analyticsRes, ordersRes] = await Promise.all([
          api.get('/order/admin/analytics'),
          api.get('/order/admin/all')
        ]);
        setAnalytics(analyticsRes.data);
        setRecentOrders(ordersRes.data.slice(0, 5));
      } catch (err) {
        setError('Unable to fetch analytics data.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const fetchInsights = async () => {
    setInsightsLoading(true);
    try {
      const response = await api.get('/admin/insights');
      setInsights(response.data.insights);
    } catch (err) {
      setInsights('Failed to load AI insights.');
    } finally {
      setInsightsLoading(false);
    }
  };

  const currentRevenue = analytics?.totalRevenue || 0;
  const goalProgress = Math.min((currentRevenue / MONTHLY_GOAL) * 100, 100);
  const isGoalReached = currentRevenue >= MONTHLY_GOAL;

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-2 sm:p-4">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
      >
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600">
            Admin Analytics
          </h1>
          <p className="mt-2 text-sm text-slate-500 font-medium">Sales overview, live activity, and AI insights.</p>
        </div>
        <div className="flex-1 max-w-md ml-auto hidden md:block">
          <div className="flex justify-between text-sm mb-2 font-semibold text-slate-700">
            <span>Monthly Goal</span>
            <span>${currentRevenue.toLocaleString()} / ${MONTHLY_GOAL.toLocaleString()}</span>
          </div>
          <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${goalProgress}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className={`h-full rounded-full ${isGoalReached ? 'bg-emerald-500' : 'bg-gradient-to-r from-blue-500 to-indigo-500'}`}
            />
          </div>
          {isGoalReached && <p className="text-xs text-emerald-600 mt-1 font-medium flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> Goal Reached!</p>}
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { title: "Total Revenue", value: `$${currentRevenue.toLocaleString()}`, icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-50 border-blue-100" },
          { title: "Orders (30 days)", value: analytics?.ordersCount || 0, icon: Activity, color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-100" },
          { title: "Low Stock Items", value: analytics?.lowStockCount || 0, icon: Package, color: "text-orange-600", bg: "bg-orange-50 border-orange-100" },
          { title: "AI Insights", value: insights ? "Ready" : "Waiting", icon: AlertTriangle, color: "text-purple-600", bg: "bg-purple-50 border-purple-100" }
        ].map((stat, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`rounded-3xl border p-6 shadow-sm hover:shadow-md transition-shadow ${stat.bg}`}
          >
            <div className="flex items-start gap-4">
              <div className={`rounded-2xl bg-white p-3 shadow-sm ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-600">{stat.title}</p>
                <p className="mt-1 text-3xl font-extrabold text-slate-900">{stat.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        {/* Chart Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col"
        >
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">Revenue Trend</h2>
            <p className="text-sm text-slate-500">Last 30 days performance</p>
          </div>
          {loading ? (
            <div className="flex-1 flex items-center justify-center text-slate-400">Loading chart...</div>
          ) : (
            <div className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics?.salesByDay || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} hide={window.innerWidth < 640} />
                  <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} 
                  />
                  <Area type="monotone" dataKey="sales" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </motion.section>

        {/* Activity & AI Panel */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Recent Activity</h2>
              <Clock className="w-5 h-5 text-slate-400" />
            </div>
            <div className="space-y-4">
              {recentOrders.length === 0 ? (
                <p className="text-sm text-slate-500">No recent orders found.</p>
              ) : (
                recentOrders.map((order, idx) => (
                  <motion.div 
                    key={order._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + idx * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100"
                  >
                    <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <p className="text-sm font-semibold text-slate-900 truncate">Order #{order._id.slice(-6)}</p>
                      <p className="text-xs text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-emerald-600">${order.totalAmount.toFixed(2)}</p>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-full bg-slate-100 text-slate-600">{order.status}</span>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.section>

          {/* AI Insights Panel */}
          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 p-6 shadow-md text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <AlertTriangle className="w-32 h-32" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">AI Strategist</h2>
                <Button 
                  onClick={fetchInsights} 
                  disabled={insightsLoading} 
                  size="sm"
                  variant="secondary"
                  className="rounded-full bg-white/10 hover:bg-white/20 text-white border-0"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${insightsLoading ? 'animate-spin' : ''}`} />
                  {insightsLoading ? 'Analyzing...' : 'Generate'}
                </Button>
              </div>
              <div className="min-h-[160px] rounded-2xl bg-white/5 border border-white/10 p-4 text-sm text-slate-200 overflow-auto prose prose-invert prose-sm">
                {insights ? (
                  <div dangerouslySetInnerHTML={{ __html: insights.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>') }} />
                ) : (
                  <p className="opacity-70 flex items-center h-full">Click generate to receive AI-powered recommendations based on your store's performance.</p>
                )}
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

