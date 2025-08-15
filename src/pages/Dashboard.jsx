import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { Coffee } from "lucide-react";
const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 12485,
    activeUsers: 8562,
    revenue: 245678,
    orders: 3426,
    newSignups: 234,
    conversionRate: 3.2,
    avgOrderValue: 89.50,
    customerSatisfaction: 4.8
  });

  const [recentActivities] = useState([
    { id: 1, user: '张三', action: '创建了新项目', time: '2分钟前', type: 'success', avatar: '👨‍💼' },
    { id: 2, user: '李四', action: '更新了个人资料', time: '5分钟前', type: 'info', avatar: '👩‍💻' },
    { id: 3, user: '王五', action: '删除了订单项', time: '10分钟前', type: 'warning', avatar: '👨‍🔧' },
    { id: 4, user: '赵六', action: '完成了购买', time: '15分钟前', type: 'success', avatar: '👩‍🎨' },
    { id: 5, user: '孙七', action: '登录失败', time: '20分钟前', type: 'error', avatar: '👨‍🎓' },
    { id: 6, user: '周八', action: '上传了文件', time: '25分钟前', type: 'info', avatar: '👩‍🔬' }
  ]);

  const [salesData] = useState([
    { month: '1月', sales: 4000, revenue: 24000, users: 240 },
    { month: '2月', sales: 3000, revenue: 13980, users: 198 },
    { month: '3月', sales: 5000, revenue: 39800, users: 320 },
    { month: '4月', sales: 4780, revenue: 39080, users: 290 },
    { month: '5月', sales: 5890, revenue: 48000, users: 380 },
    { month: '6月', sales: 6390, revenue: 58000, users: 420 }
  ]);

  const [pieData] = useState([
    { name: '移动端', value: 45, color: '#8884d8' },
    { name: '桌面端', value: 35, color: '#82ca9d' },
    { name: '平板端', value: 20, color: '#ffc658' }
  ]);

  const [topProducts] = useState([
    { id: 1, name: '智能手机', sales: 1234, revenue: 98765, trend: 'up', change: '+12%' },
    { id: 2, name: '笔记本电脑', sales: 987, revenue: 78900, trend: 'up', change: '+8%' },
    { id: 3, name: '无线耳机', sales: 756, revenue: 45600, trend: 'down', change: '-3%' },
    { id: 4, name: '智能手表', sales: 543, revenue: 32580, trend: 'up', change: '+15%' },
    { id: 5, name: '平板电脑', sales: 432, revenue: 25920, trend: 'down', change: '-5%' }
  ]);

  const [notifications] = useState([
    { id: 1, title: '系统维护通知', message: '今晚23:00-01:00进行系统维护', time: '1小时前', priority: 'warning' },
    { id: 2, title: '新功能上线', message: '数据分析模块已正式发布', time: '3小时前', priority: 'success' },
    { id: 3, title: '安全提醒', message: '检测到异常登录尝试', time: '5小时前', priority: 'error' },
    { id: 4, title: '订单提醒', message: '有5个订单待处理', time: '8小时前', priority: 'info' }
  ]);

  const getTypeColor = (type) => {
    switch (type) {
      case 'success': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      case 'info': return 'text-info';
      default: return 'text-base-content';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'success': return 'alert-success';
      case 'warning': return 'alert-warning';
      case 'error': return 'alert-error';
      case 'info': return 'alert-info';
      default: return '';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'CNY'
    }).format(amount);
  };

  return (
    <div className="p-6 space-y-6 bg-base-200 min-h-screen">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-base-content">仪表板</h1>
          <p className="text-base-content/60 mt-2">欢迎回来！以下是今天的概览数据。</p>
        </div>
        <div className="flex gap-3">
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-outline btn-sm">
              📅 时间范围
            </label>
            <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
              <li><a>今天</a></li>
              <li><a>本周</a></li>
              <li><a>本月</a></li>
              <li><a>本季度</a></li>
            </ul>
          </div>
          <button className="btn btn-outline btn-sm">
            📊 导出报告
          </button>
          <button className="btn btn-primary btn-sm">
            ➕ 添加组件
          </button>
        </div>
      </div>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stat bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl shadow-lg">
          <div className="stat-figure text-white/80">
            <div className="avatar">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
          <div className="stat-title text-white/80">总用户数</div>
          <div className="stat-value text-white">{stats.totalUsers.toLocaleString()}</div>
          <div className="stat-desc text-white/70">↗︎ 400 (22%) 较上月</div>
        </div>

        <div className="stat bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl shadow-lg">
          <div className="stat-figure text-white/80">
            <div className="avatar">
               <Coffee size={32}/>
            </div>
          </div>
          <div className="stat-title text-white/80">活跃用户</div>
          <div className="stat-value text-white">{stats.activeUsers.toLocaleString()}</div>
          <div className="stat-desc text-white/70">↗︎ 90 (12%) 较上月</div>
        </div>

        <div className="stat bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl shadow-lg">
          <div className="stat-figure text-white/80">
            <div className="avatar">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
          <div className="stat-title text-white/80">总收入</div>
          <div className="stat-value text-white">{formatCurrency(stats.revenue)}</div>
          <div className="stat-desc text-white/70">↘︎ 90 (4%) 较上月</div>
        </div>

        <div className="stat bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl shadow-lg">
          <div className="stat-figure text-white/80">
            <div className="avatar">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
          <div className="stat-title text-white/80">订单数量</div>
          <div className="stat-value text-white">{stats.orders.toLocaleString()}</div>
          <div className="stat-desc text-white/70">↗︎ 12 (4%) 较上月</div>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stat bg-base-100 rounded-lg shadow border border-base-300">
          <div className="stat-title">新用户注册</div>
          <div className="stat-value text-accent">{stats.newSignups}</div>
          <div className="stat-desc text-accent">本周新增</div>
        </div>
        
        <div className="stat bg-base-100 rounded-lg shadow border border-base-300">
          <div className="stat-title">转化率</div>
          <div className="stat-value text-secondary">{stats.conversionRate}%</div>
          <div className="stat-desc text-secondary">访问到购买</div>
        </div>
        
        <div className="stat bg-base-100 rounded-lg shadow border border-base-300">
          <div className="stat-title">平均订单金额</div>
          <div className="stat-value text-success">{formatCurrency(stats.avgOrderValue)}</div>
          <div className="stat-desc text-success">单笔订单</div>
        </div>
        
        <div className="stat bg-base-100 rounded-lg shadow border border-base-300">
          <div className="stat-title">客户满意度</div>
          <div className="stat-value text-warning">{stats.customerSatisfaction}/5</div>
          <div className="stat-desc text-warning">平均评分</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Trend Chart */}
        <div className="lg:col-span-2 card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <div className="flex justify-between items-center mb-6">
              <h2 className="card-title text-2xl">销售趋势</h2>
              <div className="tabs tabs-boxed">
                <a className="tab tab-active">月度</a>
                <a className="tab">周度</a>
                <a className="tab">日度</a>
              </div>
            </div>
            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value, name) => [value, name === 'sales' ? '销售额' : '收入']} />
                  <Area type="monotone" dataKey="revenue" stackId="1" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="sales" stackId="1" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Device Usage Pie Chart */}
        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <h2 className="card-title text-xl mb-4">设备使用分布</h2>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-4">
              {pieData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
                  <span className="text-sm">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <div className="flex justify-between items-center mb-6">
              <h2 className="card-title text-xl">最近活动</h2>
              <button className="btn btn-ghost btn-sm">查看全部</button>
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4 p-4 rounded-lg bg-base-200/50 hover:bg-base-200 transition-colors">
                  <div className="avatar">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-lg">{activity.avatar}</span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{activity.user}</span>
                      <span className={`badge badge-sm ${getTypeColor(activity.type)}`}>
                        {activity.type}
                      </span>
                    </div>
                    <p className="text-sm text-base-content/70">{activity.action}</p>
                    <p className="text-xs text-base-content/50 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <div className="flex justify-between items-center mb-6">
              <h2 className="card-title text-xl">通知中心</h2>
              <div className="badge badge-primary">{notifications.length}</div>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {notifications.map((notification) => (
                <div key={notification.id} className={`alert ${getPriorityColor(notification.priority)} text-sm`}>
                  <div className="flex-1">
                    <h4 className="font-medium">{notification.title}</h4>
                    <p className="text-xs opacity-80 mt-1">{notification.message}</p>
                    <p className="text-xs opacity-60 mt-2">{notification.time}</p>
                  </div>
                  <button className="btn btn-ghost btn-xs">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top Products Table */}
      <div className="card bg-base-100 shadow-lg border border-base-300">
        <div className="card-body">
          <div className="flex justify-between items-center mb-6">
            <h2 className="card-title text-xl">热销产品</h2>
            <div className="join">
              <input className="input input-bordered join-item input-sm" placeholder="搜索产品..." />
              <button className="btn join-item btn-sm">搜索</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>排名</th>
                  <th>产品名称</th>
                  <th>销售量</th>
                  <th>收入</th>
                  <th>变化趋势</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, index) => (
                  <tr key={product.id} className="hover">
                    <td>
                      <div className="flex items-center gap-2">
                        <div className={`badge ${index < 3 ? 'badge-warning' : 'badge-ghost'}`}>
                          #{index + 1}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="font-medium">{product.name}</div>
                    </td>
                    <td>{product.sales.toLocaleString()}</td>
                    <td>{formatCurrency(product.revenue)}</td>
                    <td>
                      <div className={`flex items-center gap-1 ${product.trend === 'up' ? 'text-success' : 'text-error'}`}>
                        {product.trend === 'up' ? '↗' : '↘'}
                        <span>{product.change}</span>
                      </div>
                    </td>
                    <td>
                      <div className="dropdown dropdown-end">
                        <label tabIndex={0} className="btn btn-ghost btn-xs">⋯</label>
                        <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-32">
                          <li><a>查看详情</a></li>
                          <li><a>编辑</a></li>
                          <li><a>删除</a></li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card bg-base-100 shadow-lg border border-base-300">
        <div className="card-body">
          <h2 className="card-title text-xl mb-6">快速操作</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <button className="btn btn-outline flex-col h-24 gap-2 hover:btn-primary transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              <span className="text-xs">添加用户</span>
            </button>
            
            <button className="btn btn-outline flex-col h-24 gap-2 hover:btn-secondary transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
              <span className="text-xs">生成报告</span>
            </button>
            
            <button className="btn btn-outline flex-col h-24 gap-2 hover:btn-accent transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-xs">安全扫描</span>
            </button>
            
            <button className="btn btn-outline flex-col h-24 gap-2 hover:btn-success transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
              </svg>
              <span className="text-xs">同步数据</span>
            </button>

            <button className="btn btn-outline flex-col h-24 gap-2 hover:btn-warning transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
              <span className="text-xs">系统设置</span>
            </button>

            <button className="btn btn-outline flex-col h-24 gap-2 hover:btn-info transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <span className="text-xs">帮助中心</span>
            </button>
          </div>
        </div>
      </div>

      {/* Progress & Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Goals */}
        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <h2 className="card-title text-xl mb-6">本月目标</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">销售目标</span>
                  <span className="text-sm">75%</span>
                </div>
                <progress className="progress progress-primary w-full" value="75" max="100"></progress>
                <div className="text-xs text-base-content/60 mt-1">已完成 ¥187,500 / ¥250,000</div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">用户增长</span>
                  <span className="text-sm">60%</span>
                </div>
                <progress className="progress progress-secondary w-full" value="60" max="100"></progress>
                <div className="text-xs text-base-content/60 mt-1">已增长 600 / 1,000 用户</div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">订单完成率</span>
                  <span className="text-sm">92%</span>
                </div>
                <progress className="progress progress-accent w-full" value="92" max="100"></progress>
                <div className="text-xs text-base-content/60 mt-1">已完成 920 / 1,000 订单</div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">客户满意度</span>
                  <span className="text-sm">96%</span>
                </div>
                <progress className="progress progress-success w-full" value="96" max="100"></progress>
                <div className="text-xs text-base-content/60 mt-1">4.8/5.0 星评分</div>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <h2 className="card-title text-xl mb-6">性能指标</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="radial-progress text-primary" style={{"--value": 70}} role="progressbar">70%</div>
                <p className="text-sm mt-2">服务器负载</p>
              </div>
              
              <div className="text-center">
                <div className="radial-progress text-secondary" style={{"--value": 85}} role="progressbar">85%</div>
                <p className="text-sm mt-2">内存使用</p>
              </div>
              
              <div className="text-center">
                <div className="radial-progress text-accent" style={{"--value": 45}} role="progressbar">45%</div>
                <p className="text-sm mt-2">磁盘空间</p>
              </div>
              
              <div className="text-center">
                <div className="radial-progress text-success" style={{"--value": 99}} role="progressbar">99%</div>
                <p className="text-sm mt-2">系统正常</p>
              </div>
            </div>
            
            <div className="divider"></div>
            
            <div className="stats stats-vertical lg:stats-horizontal shadow">
              <div className="stat">
                <div className="stat-title">平均响应时间</div>
                <div className="stat-value text-sm">245ms</div>
                <div className="stat-desc">优秀</div>
              </div>
              
              <div className="stat">
                <div className="stat-title">API 调用</div>
                <div className="stat-value text-sm">1.2M</div>
                <div className="stat-desc">今日</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Weather & Calendar Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weather Widget */}
        <div className="card bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-lg">
          <div className="card-body">
            <h3 className="card-title text-white">今日天气</h3>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-4xl font-bold">23°C</div>
                <div className="text-sm opacity-80">多云转晴</div>
                <div className="text-xs opacity-60 mt-1">北京市</div>
              </div>
              <div className="text-6xl">⛅</div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4 text-center">
              <div>
                <div className="text-xs opacity-80">湿度</div>
                <div className="text-sm font-medium">65%</div>
              </div>
              <div>
                <div className="text-xs opacity-80">风速</div>
                <div className="text-sm font-medium">12km/h</div>
              </div>
              <div>
                <div className="text-xs opacity-80">紫外线</div>
                <div className="text-sm font-medium">中等</div>
              </div>
            </div>
          </div>
        </div>

        {/* Calendar Widget */}
        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <h3 className="card-title">今日日程</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="badge badge-primary badge-sm">09:00</div>
                <div className="flex-1">
                  <div className="text-sm font-medium">团队会议</div>
                  <div className="text-xs text-base-content/60">会议室A</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="badge badge-secondary badge-sm">14:00</div>
                <div className="flex-1">
                  <div className="text-sm font-medium">客户演示</div>
                  <div className="text-xs text-base-content/60">线上会议</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="badge badge-accent badge-sm">16:30</div>
                <div className="flex-1">
                  <div className="text-sm font-medium">项目评审</div>
                  <div className="text-xs text-base-content/60">会议室B</div>
                </div>
              </div>
            </div>
            
            <button className="btn btn-outline btn-sm mt-4">查看完整日程</button>
          </div>
        </div>

        {/* Quick Notes */}
        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <h3 className="card-title">快速备忘</h3>
            <textarea 
              className="textarea textarea-bordered h-32 text-sm" 
              placeholder="在这里记录重要信息..."
              defaultValue="• 下周一发布新版本&#10;• 联系供应商确认订单&#10;• 准备月度总结报告"
            ></textarea>
            <div className="flex justify-end gap-2 mt-3">
              <button className="btn btn-ghost btn-xs">清空</button>
              <button className="btn btn-primary btn-xs">保存</button>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media & Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Social Media Stats */}
        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <h2 className="card-title text-xl mb-6">社交媒体统计</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 border border-blue-200">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-bold">f</div>
                  <div>
                    <div className="font-medium">Facebook</div>
                    <div className="text-sm text-base-content/60">粉丝数量</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg">12.5K</div>
                  <div className="text-sm text-success">+2.3%</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-lg bg-pink-50 border border-pink-200">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center text-white text-sm font-bold">📷</div>
                  <div>
                    <div className="font-medium">Instagram</div>
                    <div className="text-sm text-base-content/60">关注者</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg">8.7K</div>
                  <div className="text-sm text-success">+5.1%</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 border border-blue-200">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-400 flex items-center justify-center text-white text-sm font-bold">𝕏</div>
                  <div>
                    <div className="font-medium">Twitter</div>
                    <div className="text-sm text-base-content/60">粉丝数量</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg">5.2K</div>
                  <div className="text-sm text-error">-1.2%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Website Analytics */}
        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <h2 className="card-title text-xl mb-6">网站分析</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 rounded-lg bg-primary/10">
                <div className="text-2xl font-bold text-primary">24.5K</div>
                <div className="text-sm text-base-content/60">页面浏览量</div>
                <div className="text-xs text-success mt-1">↗ +12%</div>
              </div>
              
              <div className="text-center p-4 rounded-lg bg-secondary/10">
                <div className="text-2xl font-bold text-secondary">3.2K</div>
                <div className="text-sm text-base-content/60">独立访客</div>
                <div className="text-xs text-success mt-1">↗ +8%</div>
              </div>
              
              <div className="text-center p-4 rounded-lg bg-accent/10">
                <div className="text-2xl font-bold text-accent">2:35</div>
                <div className="text-sm text-base-content/60">平均停留</div>
                <div className="text-xs text-warning mt-1">→ 0%</div>
              </div>
              
              <div className="text-center p-4 rounded-lg bg-success/10">
                <div className="text-2xl font-bold text-success">68%</div>
                <div className="text-sm text-base-content/60">跳出率</div>
                <div className="text-xs text-error mt-1">↘ -5%</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>页面加载速度</span>
                <span className="text-success">优秀</span>
              </div>
              <progress className="progress progress-success w-full" value="90" max="100"></progress>
              
              <div className="flex justify-between text-sm">
                <span>SEO 评分</span>
                <span className="text-warning">良好</span>
              </div>
              <progress className="progress progress-warning w-full" value="75" max="100"></progress>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="stats stats-vertical lg:stats-horizontal shadow w-full bg-base-100">
        <div className="stat">
          <div className="stat-figure text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
          </div>
          <div className="stat-title">系统运行时间</div>
          <div className="stat-value text-primary">99.9%</div>
          <div className="stat-desc">30天平均正常运行时间</div>
        </div>

        <div className="stat">
          <div className="stat-figure text-secondary">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>
          <div className="stat-title">数据处理</div>
          <div className="stat-value text-secondary">2.6M</div>
          <div className="stat-desc">今日处理的数据条数</div>
        </div>

        <div className="stat">
          <div className="stat-figure text-accent">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"></path>
            </svg>
          </div>
          <div className="stat-title">活跃连接</div>
          <div className="stat-value text-accent">1,247</div>
          <div className="stat-desc">当前在线用户数量</div>
        </div>

        <div className="stat">
          <div className="stat-figure text-success">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
            </svg>
          </div>
          <div className="stat-title">存储使用</div>
          <div className="stat-value text-success">1.2TB</div>
          <div className="stat-desc">总存储空间的65%</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;