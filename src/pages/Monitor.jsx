import React, { useState, useEffect } from 'react';

const Monitor = () => {
  const [systemMetrics, setSystemMetrics] = useState({
    cpu: 65,
    memory: 72,
    disk: 45,
    network: 89
  });

  const [serverStatus, setServerStatus] = useState([
    { id: 1, name: 'Web Server', status: 'online', uptime: '15 days', response: '45ms', load: 'low' },
    { id: 2, name: 'Database Server', status: 'online', uptime: '23 days', response: '12ms', load: 'medium' },
    { id: 3, name: 'API Server', status: 'warning', uptime: '8 days', response: '156ms', load: 'high' },
    { id: 4, name: 'Cache Server', status: 'online', uptime: '45 days', response: '3ms', load: 'low' },
    { id: 5, name: 'File Server', status: 'offline', uptime: '0 days', response: 'N/A', load: 'N/A' }
  ]);

  const [logs, setLogs] = useState([
    { id: 1, timestamp: '2024-01-15 14:30:25', level: 'info', service: 'API', message: 'User authentication successful', source: 'auth.service' },
    { id: 2, timestamp: '2024-01-15 14:29:18', level: 'warning', service: 'DB', message: 'High connection count detected', source: 'database.monitor' },
    { id: 3, timestamp: '2024-01-15 14:28:45', level: 'error', service: 'API', message: 'Payment gateway timeout', source: 'payment.service' },
    { id: 4, timestamp: '2024-01-15 14:27:32', level: 'info', service: 'WEB', message: 'New user registered', source: 'user.controller' },
    { id: 5, timestamp: '2024-01-15 14:26:15', level: 'debug', service: 'CACHE', message: 'Cache invalidated for user-123', source: 'cache.manager' },
    { id: 6, timestamp: '2024-01-15 14:25:08', level: 'info', service: 'API', message: 'Scheduled backup completed', source: 'backup.service' },
    { id: 7, timestamp: '2024-01-15 14:24:42', level: 'warning', service: 'WEB', message: 'Slow query detected: users table', source: 'query.monitor' },
    { id: 8, timestamp: '2024-01-15 14:23:55', level: 'error', service: 'EMAIL', message: 'SMTP server connection failed', source: 'email.service' }
  ]);

  const [alerts, setAlerts] = useState([
    { id: 1, type: 'critical', title: 'File Server Down', message: 'File server has been offline for 2 hours', time: '2 hours ago' },
    { id: 2, type: 'warning', title: 'High API Response Time', message: 'API server response time exceeded 150ms', time: '15 minutes ago' },
    { id: 3, type: 'info', title: 'Scheduled Maintenance', message: 'Database maintenance scheduled for tonight', time: '1 hour ago' }
  ]);

  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(30);

  // Simulate real-time data updates
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      setSystemMetrics(prev => ({
        cpu: Math.max(10, Math.min(95, prev.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.max(20, Math.min(90, prev.memory + (Math.random() - 0.5) * 8)),
        disk: Math.max(10, Math.min(80, prev.disk + (Math.random() - 0.5) * 5)),
        network: Math.max(30, Math.min(100, prev.network + (Math.random() - 0.5) * 15))
      }));
    }, refreshInterval * 1000);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'text-success';
      case 'warning': return 'text-warning';
      case 'offline': return 'text-error';
      default: return 'text-base-content';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'online': return <span className="badge badge-success">Online</span>;
      case 'warning': return <span className="badge badge-warning">Warning</span>;
      case 'offline': return <span className="badge badge-error">Offline</span>;
      default: return <span className="badge badge-ghost">{status}</span>;
    }
  };

  const getLoadBadge = (load) => {
    switch (load) {
      case 'low': return <span className="badge badge-success badge-outline">Low</span>;
      case 'medium': return <span className="badge badge-warning badge-outline">Medium</span>;
      case 'high': return <span className="badge badge-error badge-outline">High</span>;
      default: return <span className="badge badge-ghost">N/A</span>;
    }
  };

  const getLogLevelColor = (level) => {
    switch (level) {
      case 'error': return 'text-error';
      case 'warning': return 'text-warning';
      case 'info': return 'text-info';
      case 'debug': return 'text-base-content/60';
      default: return 'text-base-content';
    }
  };

  const getLogLevelBadge = (level) => {
    switch (level) {
      case 'error': return <span className="badge badge-error badge-xs">ERROR</span>;
      case 'warning': return <span className="badge badge-warning badge-xs">WARN</span>;
      case 'info': return <span className="badge badge-info badge-xs">INFO</span>;
      case 'debug': return <span className="badge badge-ghost badge-xs">DEBUG</span>;
      default: return <span className="badge badge-ghost badge-xs">{level.toUpperCase()}</span>;
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'critical': return '🚨';
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      default: return '📋';
    }
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'critical': return 'alert-error';
      case 'warning': return 'alert-warning';
      case 'info': return 'alert-info';
      default: return 'alert';
    }
  };

  const getMetricColor = (value) => {
    if (value < 50) return 'progress-success';
    if (value < 80) return 'progress-warning';
    return 'progress-error';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content">System Monitor</h1>
          <p className="text-base-content/60 mt-1">Real-time system performance and monitoring</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="form-control">
            <label className="label cursor-pointer gap-2">
              <span className="label-text">Auto Refresh</span>
              <input
                type="checkbox"
                className="toggle toggle-primary"
                checked={autoRefresh}
                onChange={(e) => setAutoRefresh(e.target.checked)}
              />
            </label>
          </div>
          <select
            className="select select-bordered select-sm"
            value={refreshInterval}
            onChange={(e) => setRefreshInterval(Number(e.target.value))}
            disabled={!autoRefresh}
          >
            <option value={5}>5s</option>
            <option value={10}>10s</option>
            <option value={30}>30s</option>
            <option value={60}>1m</option>
          </select>
          <button className="btn btn-primary btn-sm">
            🔄 Refresh Now
          </button>
        </div>
      </div>

      {/* System Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card bg-base-100 shadow-sm border">
          <div className="card-body">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">CPU Usage</h3>
              <span className="text-2xl">🖥️</span>
            </div>
            <div className="space-y-2">
              <progress
                className={`progress ${getMetricColor(systemMetrics.cpu)} w-full`}
                value={systemMetrics.cpu}
                max="100"
              ></progress>
              <div className="text-right text-sm font-mono">{systemMetrics.cpu.toFixed(1)}%</div>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border">
          <div className="card-body">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Memory</h3>
              <span className="text-2xl">💾</span>
            </div>
            <div className="space-y-2">
              <progress
                className={`progress ${getMetricColor(systemMetrics.memory)} w-full`}
                value={systemMetrics.memory}
                max="100"
              ></progress>
              <div className="text-right text-sm font-mono">{systemMetrics.memory.toFixed(1)}%</div>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border">
          <div className="card-body">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Disk Usage</h3>
              <span className="text-2xl">💿</span>
            </div>
            <div className="space-y-2">
              <progress
                className={`progress ${getMetricColor(systemMetrics.disk)} w-full`}
                value={systemMetrics.disk}
                max="100"
              ></progress>
              <div className="text-right text-sm font-mono">{systemMetrics.disk.toFixed(1)}%</div>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border">
          <div className="card-body">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Network</h3>
              <span className="text-2xl">🌐</span>
            </div>
            <div className="space-y-2">
              <progress
                className={`progress ${getMetricColor(systemMetrics.network)} w-full`}
                value={systemMetrics.network}
                max="100"
              ></progress>
              <div className="text-right text-sm font-mono">{systemMetrics.network.toFixed(1)}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="card bg-base-100 shadow-sm border">
          <div className="card-body">
            <h2 className="card-title mb-4">Active Alerts</h2>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className={`alert ${getAlertColor(alert.type)}`}>
                  <span className="text-lg">{getAlertIcon(alert.type)}</span>
                  <div>
                    <h3 className="font-bold">{alert.title}</h3>
                    <div className="text-sm">{alert.message}</div>
                    <div className="text-xs opacity-70">{alert.time}</div>
                  </div>
                  <button className="btn btn-ghost btn-xs">Dismiss</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Server Status */}
        <div className="card bg-base-100 shadow-sm border">
          <div className="card-body">
            <h2 className="card-title mb-4">Server Status</h2>
            <div className="overflow-x-auto">
              <table className="table table-sm w-full">
                <thead>
                  <tr>
                    <th>Server</th>
                    <th>Status</th>
                    <th>Uptime</th>
                    <th>Load</th>
                    <th>Response</th>
                  </tr>
                </thead>
                <tbody>
                  {serverStatus.map((server) => (
                    <tr key={server.id} className="hover">
                      <td className="font-medium">{server.name}</td>
                      <td>{getStatusBadge(server.status)}</td>
                      <td className="font-mono text-sm">{server.uptime}</td>
                      <td>{getLoadBadge(server.load)}</td>
                      <td className="font-mono text-sm">{server.response}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* System Logs */}
        <div className="card bg-base-100 shadow-sm border">
          <div className="card-body">
            <div className="flex items-center justify-between mb-4">
              <h2 className="card-title">Recent Logs</h2>
              <div className="flex gap-2">
                <button className="btn btn-ghost btn-xs">Clear</button>
                <button className="btn btn-ghost btn-xs">Export</button>
              </div>
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {logs.map((log) => (
                <div key={log.id} className="text-xs border-l-2 border-base-300 pl-3 py-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-base-content/60">{log.timestamp}</span>
                    {getLogLevelBadge(log.level)}
                    <span className="badge badge-outline badge-xs">{log.service}</span>
                  </div>
                  <div className={`${getLogLevelColor(log.level)} mb-1`}>{log.message}</div>
                  <div className="text-base-content/40">Source: {log.source}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Performance Chart Placeholder */}
      <div className="card bg-base-100 shadow-sm border">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <h2 className="card-title">Performance History</h2>
            <div className="flex gap-2">
              <button className="btn btn-outline btn-sm">Last Hour</button>
              <button className="btn btn-outline btn-sm">Last Day</button>
              <button className="btn btn-outline btn-sm">Last Week</button>
            </div>
          </div>
          <div className="w-full h-64 bg-base-200 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">📈</div>
              <p className="text-base-content/60">Performance charts would go here</p>
              <p className="text-sm text-base-content/40">Integration with Chart.js, D3, or similar</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Monitor;