import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3, TrendingUp, Home, Calendar, Star, DollarSign,
  Users, Eye, Bell, Settings, ArrowUpRight, ArrowDownRight,
  Plus, CheckCircle, Clock, XCircle, ChevronRight
} from 'lucide-react';
import { properties } from '../data/properties';

const MOCK_BOOKINGS = [
  { id: 'BK-2241', guest: 'Sarah Mitchell', property: 'Villa Azure Neum', checkIn: '2026-04-10', checkOut: '2026-04-17', nights: 7, total: 1960, status: 'confirmed', platform: 'Airbnb' },
  { id: 'BK-2240', guest: 'Marco Ferrari', property: 'Old Town Apartment Mostar', checkIn: '2026-04-05', checkOut: '2026-04-08', nights: 3, total: 255, status: 'confirmed', platform: 'Booking.com' },
  { id: 'BK-2239', guest: 'Anna Schmidt', property: 'Villa Azure Neum', checkIn: '2026-04-01', checkOut: '2026-04-06', nights: 5, total: 1400, status: 'pending', platform: 'Direct' },
  { id: 'BK-2238', guest: 'James Wilson', property: 'Bjelašnica Ski Chalet', checkIn: '2026-03-25', checkOut: '2026-03-30', nights: 5, total: 975, status: 'completed', platform: 'Expedia' },
  { id: 'BK-2237', guest: 'Emre Kaya', property: 'Sarajevo Luxury Suite', checkIn: '2026-03-20', checkOut: '2026-03-23', nights: 3, total: 435, status: 'completed', platform: 'Booking.com' },
  { id: 'BK-2236', guest: 'Julie Dupont', property: 'Villa Azure Neum', checkIn: '2026-03-15', checkOut: '2026-03-17', nights: 2, total: 560, status: 'cancelled', platform: 'Airbnb' },
];

const MONTHLY_REVENUE = [
  { month: 'Oct', revenue: 2100 },
  { month: 'Nov', revenue: 1800 },
  { month: 'Dec', revenue: 3200 },
  { month: 'Jan', revenue: 2700 },
  { month: 'Feb', revenue: 3100 },
  { month: 'Mar', revenue: 4200 },
];

const maxRevenue = Math.max(...MONTHLY_REVENUE.map(m => m.revenue));

const statusStyle = {
  confirmed: 'bg-green-50 text-green-700 border border-green-100',
  pending: 'bg-amber-50 text-amber-700 border border-amber-100',
  completed: 'bg-gray-50 text-gray-600 border border-gray-100',
  cancelled: 'bg-red-50 text-red-600 border border-red-100',
};

const statusIcon = {
  confirmed: CheckCircle,
  pending: Clock,
  completed: CheckCircle,
  cancelled: XCircle,
};

const OWNER_PROPERTIES = properties.slice(0, 3);

export default function OwnerDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'properties', label: 'Properties', icon: Home },
    { id: 'payouts', label: 'Payouts', icon: DollarSign },
  ];

  const totalRevenue = MOCK_BOOKINGS.filter(b => b.status !== 'cancelled').reduce((s, b) => s + b.total, 0);
  const confirmedBookings = MOCK_BOOKINGS.filter(b => b.status === 'confirmed').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dashboard header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Owner Dashboard</h1>
              <p className="text-sm text-gray-500">Welcome back, Marko! 👋</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="w-9 h-9 bg-gradient-to-br from-brand-400 to-brand-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">MP</span>
              </div>
            </div>
          </div>
          {/* Tabs */}
          <div className="flex gap-1 overflow-x-auto pb-0 -mb-px">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-brand-600 text-brand-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                <tab.icon className="w-4 h-4" />{tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* KPI cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'This Month Revenue', value: '€4,200', change: '+18%', up: true, icon: DollarSign, color: 'brand' },
                { label: 'Active Bookings', value: confirmedBookings.toString(), change: '+2 new', up: true, icon: Calendar, color: 'green' },
                { label: 'Avg. Rating', value: '4.94 ★', change: '+0.03', up: true, icon: Star, color: 'amber' },
                { label: 'Occupancy Rate', value: '91%', change: '+7%', up: true, icon: TrendingUp, color: 'purple' },
              ].map(kpi => (
                <div key={kpi.label} className="card p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${kpi.color === 'brand' ? 'bg-brand-50' : kpi.color === 'green' ? 'bg-green-50' : kpi.color === 'amber' ? 'bg-amber-50' : 'bg-purple-50'}`}>
                      <kpi.icon className={`w-5 h-5 ${kpi.color === 'brand' ? 'text-brand-600' : kpi.color === 'green' ? 'text-green-600' : kpi.color === 'amber' ? 'text-amber-600' : 'text-purple-600'}`} />
                    </div>
                    <span className={`text-xs font-semibold flex items-center gap-0.5 ${kpi.up ? 'text-green-600' : 'text-red-500'}`}>
                      {kpi.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {kpi.change}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{kpi.value}</div>
                  <div className="text-xs text-gray-500">{kpi.label}</div>
                </div>
              ))}
            </div>

            {/* Revenue chart + platforms */}
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-gray-900">Monthly Revenue</h3>
                  <span className="text-xs text-gray-400">Last 6 months</span>
                </div>
                <div className="flex items-end gap-3 h-40">
                  {MONTHLY_REVENUE.map(m => (
                    <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs font-semibold text-gray-700">€{(m.revenue / 1000).toFixed(1)}k</span>
                      <div className="w-full bg-gray-100 rounded-t-lg overflow-hidden" style={{ height: `${(m.revenue / maxRevenue) * 100}%` }}>
                        <div className={`w-full h-full rounded-t-lg ${m.month === 'Mar' ? 'bg-brand-600' : 'bg-brand-200'} transition-all duration-500`} />
                      </div>
                      <span className="text-xs text-gray-400">{m.month}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-6">
                <h3 className="font-bold text-gray-900 mb-4">Platform Distribution</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Booking.com', pct: 42, color: 'bg-blue-500' },
                    { name: 'Airbnb', pct: 31, color: 'bg-red-400' },
                    { name: 'Expedia', pct: 15, color: 'bg-amber-400' },
                    { name: 'Direct', pct: 8, color: 'bg-green-500' },
                    { name: 'Other', pct: 4, color: 'bg-gray-400' },
                  ].map(p => (
                    <div key={p.name}>
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>{p.name}</span><span className="font-semibold">{p.pct}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full ${p.color} rounded-full transition-all duration-700`} style={{ width: `${p.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent bookings */}
            <div className="card overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <h3 className="font-bold text-gray-900">Recent Bookings</h3>
                <button onClick={() => setActiveTab('bookings')} className="text-sm text-brand-600 hover:text-brand-700 flex items-center gap-1">
                  View all <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                    <tr>
                      <th className="px-6 py-3 text-left">Booking</th>
                      <th className="px-6 py-3 text-left">Guest</th>
                      <th className="px-6 py-3 text-left">Dates</th>
                      <th className="px-6 py-3 text-left">Platform</th>
                      <th className="px-6 py-3 text-right">Total</th>
                      <th className="px-6 py-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {MOCK_BOOKINGS.slice(0, 4).map(b => {
                      const Icon = statusIcon[b.status];
                      return (
                        <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 font-medium text-gray-900">{b.id}</td>
                          <td className="px-6 py-4 text-gray-700">{b.guest}</td>
                          <td className="px-6 py-4 text-gray-500 text-xs">{b.checkIn} → {b.checkOut}</td>
                          <td className="px-6 py-4">
                            <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs">{b.platform}</span>
                          </td>
                          <td className="px-6 py-4 text-right font-semibold text-gray-900">€{b.total}</td>
                          <td className="px-6 py-4 text-center">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle[b.status]}`}>
                              <Icon className="w-3 h-3" />{b.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">All Bookings</h2>
              <div className="flex gap-3">
                {['All', 'Confirmed', 'Pending', 'Completed', 'Cancelled'].map(f => (
                  <button key={f} className="px-3 py-1.5 text-sm rounded-lg border border-gray-200 text-gray-600 hover:border-brand-400 hover:text-brand-600 transition-colors">{f}</button>
                ))}
              </div>
            </div>
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                    <tr>
                      <th className="px-6 py-3 text-left">ID</th>
                      <th className="px-6 py-3 text-left">Guest</th>
                      <th className="px-6 py-3 text-left">Property</th>
                      <th className="px-6 py-3 text-left">Dates</th>
                      <th className="px-6 py-3 text-left">Nights</th>
                      <th className="px-6 py-3 text-left">Platform</th>
                      <th className="px-6 py-3 text-right">Total</th>
                      <th className="px-6 py-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {MOCK_BOOKINGS.map(b => {
                      const Icon = statusIcon[b.status];
                      return (
                        <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 font-mono text-xs text-gray-500">{b.id}</td>
                          <td className="px-6 py-4 font-medium text-gray-900">{b.guest}</td>
                          <td className="px-6 py-4 text-gray-600 text-xs max-w-32 truncate">{b.property}</td>
                          <td className="px-6 py-4 text-gray-500 text-xs">{b.checkIn}<br />{b.checkOut}</td>
                          <td className="px-6 py-4 text-gray-600">{b.nights}n</td>
                          <td className="px-6 py-4"><span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs">{b.platform}</span></td>
                          <td className="px-6 py-4 text-right font-bold text-gray-900">€{b.total}</td>
                          <td className="px-6 py-4 text-center">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle[b.status]}`}>
                              <Icon className="w-3 h-3" />{b.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'properties' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Your Properties</h2>
              <Link to="/list-property" className="btn-primary flex items-center gap-2 text-sm py-2">
                <Plus className="w-4 h-4" /> Add Property
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {OWNER_PROPERTIES.map(p => (
                <div key={p.id} className="card overflow-hidden">
                  <div className="relative h-44">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                    <div className="absolute top-3 right-3">
                      <span className="bg-green-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">Active</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-1 text-sm">{p.name}</h3>
                    <p className="text-xs text-gray-500 mb-3">{p.location} · {p.type}</p>
                    <div className="grid grid-cols-3 gap-2 text-center mb-4">
                      <div className="bg-gray-50 rounded-lg p-2">
                        <div className="text-sm font-bold text-gray-900">€{p.pricePerNight}</div>
                        <div className="text-xs text-gray-400">per night</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2">
                        <div className="text-sm font-bold text-gray-900">{p.rating}</div>
                        <div className="text-xs text-gray-400">rating</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2">
                        <div className="text-sm font-bold text-gray-900">{p.reviews}</div>
                        <div className="text-xs text-gray-400">reviews</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/properties/${p.id}`} className="btn-secondary flex-1 text-center text-xs py-2">View Listing</Link>
                      <button className="flex-1 bg-brand-50 text-brand-700 border border-brand-200 rounded-xl text-xs py-2 font-semibold hover:bg-brand-100 transition-colors">Edit</button>
                    </div>
                  </div>
                </div>
              ))}
              {/* Add new card */}
              <Link to="/list-property" className="card border-dashed border-2 flex flex-col items-center justify-center h-64 text-gray-400 hover:text-brand-600 hover:border-brand-300 transition-colors group">
                <div className="w-12 h-12 bg-gray-100 group-hover:bg-brand-50 rounded-full flex items-center justify-center mb-3 transition-colors">
                  <Plus className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium">Add New Property</span>
              </Link>
            </div>
          </div>
        )}

        {activeTab === 'payouts' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Payouts</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { label: 'Total Earned (All Time)', value: '€18,450', icon: DollarSign, color: 'green' },
                { label: 'Pending Payout', value: '€2,215', icon: Clock, color: 'amber' },
                { label: 'Next Payout Date', value: 'Apr 1, 2026', icon: Calendar, color: 'brand' },
              ].map(s => (
                <div key={s.label} className="card p-5 flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${s.color === 'green' ? 'bg-green-50' : s.color === 'amber' ? 'bg-amber-50' : 'bg-brand-50'}`}>
                    <s.icon className={`w-5 h-5 ${s.color === 'green' ? 'text-green-600' : s.color === 'amber' ? 'text-amber-600' : 'text-brand-600'}`} />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-gray-900">{s.value}</div>
                    <div className="text-xs text-gray-500">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="card overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h3 className="font-bold text-gray-900">Payout History</h3>
              </div>
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                  <tr>
                    <th className="px-6 py-3 text-left">Period</th>
                    <th className="px-6 py-3 text-left">Bookings</th>
                    <th className="px-6 py-3 text-right">Gross Revenue</th>
                    <th className="px-6 py-3 text-right">Commission (18%)</th>
                    <th className="px-6 py-3 text-right">Your Payout</th>
                    <th className="px-6 py-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[
                    { period: 'March 2026', bookings: 8, gross: 4200, commission: 756, payout: 3444, status: 'pending' },
                    { period: 'February 2026', bookings: 6, gross: 3100, commission: 558, payout: 2542, status: 'paid' },
                    { period: 'January 2026', bookings: 5, gross: 2700, commission: 486, payout: 2214, status: 'paid' },
                    { period: 'December 2025', bookings: 9, gross: 3200, commission: 576, payout: 2624, status: 'paid' },
                  ].map(r => (
                    <tr key={r.period} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900">{r.period}</td>
                      <td className="px-6 py-4 text-gray-600">{r.bookings}</td>
                      <td className="px-6 py-4 text-right text-gray-700">€{r.gross.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right text-red-500">-€{r.commission}</td>
                      <td className="px-6 py-4 text-right font-bold text-gray-900">€{r.payout.toLocaleString()}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${r.status === 'paid' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-amber-50 text-amber-700 border border-amber-100'}`}>
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
