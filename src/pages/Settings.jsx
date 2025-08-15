import React, { useState } from 'react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    // General Settings
    siteName: 'My Dashboard',
    siteDescription: 'A powerful dashboard for managing your application',
    timeZone: 'UTC+8',
    language: 'en',
    dateFormat: 'MM/DD/YYYY',
    
    // Appearance Settings
    theme: 'system',
    primaryColor: 'blue',
    sidebarPosition: 'left',
    compactMode: false,
    showAnimations: true,
    
    // Notification Settings
    emailNotifications: true,
    pushNotifications: false,
    smsNotifications: false,
    weeklyReports: true,
    securityAlerts: true,
    
    // Security Settings
    twoFactorAuth: false,
    sessionTimeout: '30',
    passwordExpiry: '90',
    loginAttempts: '5',
    
    // API Settings
    apiRateLimit: '1000',
    apiVersion: 'v2',
    corsEnabled: true,
    debugMode: false,
    
    // Backup Settings
    autoBackup: true,
    backupFrequency: 'daily',
    backupRetention: '30',
    backupLocation: 'cloud'
  });

  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = () => {
    // Here you would typically save to backend
    setShowSaveModal(true);
    setTimeout(() => setShowSaveModal(false), 2000);
  };

  const handleReset = () => {
    setShowResetModal(true);
  };

  const confirmReset = () => {
    // Reset to default values
    setSettings({
      siteName: 'My Dashboard',
      siteDescription: 'A powerful dashboard for managing your application',
      timeZone: 'UTC+8',
      language: 'en',
      dateFormat: 'MM/DD/YYYY',
      theme: 'system',
      primaryColor: 'blue',
      sidebarPosition: 'left',
      compactMode: false,
      showAnimations: true,
      emailNotifications: true,
      pushNotifications: false,
      smsNotifications: false,
      weeklyReports: true,
      securityAlerts: true,
      twoFactorAuth: false,
      sessionTimeout: '30',
      passwordExpiry: '90',
      loginAttempts: '5',
      apiRateLimit: '1000',
      apiVersion: 'v2',
      corsEnabled: true,
      debugMode: false,
      autoBackup: true,
      backupFrequency: 'daily',
      backupRetention: '30',
      backupLocation: 'cloud'
    });
    setShowResetModal(false);
  };

  const tabs = [
    { id: 'general', name: 'General', icon: '⚙️' },
    { id: 'appearance', name: 'Appearance', icon: '🎨' },
    { id: 'notifications', name: 'Notifications', icon: '🔔' },
    { id: 'security', name: 'Security', icon: '🔐' },
    { id: 'api', name: 'API', icon: '🔌' },
    { id: 'backup', name: 'Backup', icon: '💾' }
  ];

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Site Name</span>
        </label>
        <input
          type="text"
          className="input input-bordered"
          value={settings.siteName}
          onChange={(e) => handleSettingChange('siteName', e.target.value)}
        />
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Site Description</span>
        </label>
        <textarea
          className="textarea textarea-bordered h-24"
          value={settings.siteDescription}
          onChange={(e) => handleSettingChange('siteDescription', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Time Zone</span>
          </label>
          <select
            className="select select-bordered"
            value={settings.timeZone}
            onChange={(e) => handleSettingChange('timeZone', e.target.value)}
          >
            <option value="UTC+8">UTC+8 (Beijing)</option>
            <option value="UTC+0">UTC+0 (London)</option>
            <option value="UTC-5">UTC-5 (New York)</option>
            <option value="UTC-8">UTC-8 (Los Angeles)</option>
          </select>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Language</span>
          </label>
          <select
            className="select select-bordered"
            value={settings.language}
            onChange={(e) => handleSettingChange('language', e.target.value)}
          >
            <option value="en">English</option>
            <option value="zh">中文</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
          </select>
        </div>
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Date Format</span>
        </label>
        <select
          className="select select-bordered"
          value={settings.dateFormat}
          onChange={(e) => handleSettingChange('dateFormat', e.target.value)}
        >
          <option value="MM/DD/YYYY">MM/DD/YYYY</option>
          <option value="DD/MM/YYYY">DD/MM/YYYY</option>
          <option value="YYYY-MM-DD">YYYY-MM-DD</option>
        </select>
      </div>
    </div>
  );

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Theme</span>
        </label>
        <div className="grid grid-cols-3 gap-2">
          {['light', 'dark', 'system'].map((theme) => (
            <label key={theme} className="cursor-pointer">
              <input
                type="radio"
                name="theme"
                className="radio radio-primary"
                checked={settings.theme === theme}
                onChange={() => handleSettingChange('theme', theme)}
              />
              <span className="ml-2 capitalize">{theme}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Primary Color</span>
        </label>
        <div className="grid grid-cols-4 gap-2">
          {['blue', 'green', 'purple', 'red', 'orange', 'pink', 'yellow', 'gray'].map((color) => (
            <label key={color} className="cursor-pointer">
              <input
                type="radio"
                name="primaryColor"
                className="radio radio-primary"
                checked={settings.primaryColor === color}
                onChange={() => handleSettingChange('primaryColor', color)}
              />
              <span className="ml-2 capitalize">{color}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Sidebar Position</span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          {['left', 'right'].map((position) => (
            <label key={position} className="cursor-pointer">
              <input
                type="radio"
                name="sidebarPosition"
                className="radio radio-primary"
                checked={settings.sidebarPosition === position}
                onChange={() => handleSettingChange('sidebarPosition', position)}
              />
              <span className="ml-2 capitalize">{position}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text font-semibold">Compact Mode</span>
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={settings.compactMode}
            onChange={(e) => handleSettingChange('compactMode', e.target.checked)}
          />
        </label>
      </div>

      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text font-semibold">Show Animations</span>
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={settings.showAnimations}
            onChange={(e) => handleSettingChange('showAnimations', e.target.checked)}
          />
        </label>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text font-semibold">📧 Email Notifications</span>
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={settings.emailNotifications}
            onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
          />
        </label>
      </div>

      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text font-semibold">📱 Push Notifications</span>
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={settings.pushNotifications}
            onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
          />
        </label>
      </div>

      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text font-semibold">📱 SMS Notifications</span>
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={settings.smsNotifications}
            onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
          />
        </label>
      </div>

      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text font-semibold">📊 Weekly Reports</span>
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={settings.weeklyReports}
            onChange={(e) => handleSettingChange('weeklyReports', e.target.checked)}
          />
        </label>
      </div>

      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text font-semibold">🔒 Security Alerts</span>
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={settings.securityAlerts}
            onChange={(e) => handleSettingChange('securityAlerts', e.target.checked)}
          />
        </label>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text font-semibold">Two-Factor Authentication</span>
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={settings.twoFactorAuth}
            onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
          />
        </label>
        <label className="label">
          <span className="label-text-alt">Require 2FA for all admin users</span>
        </label>
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Session Timeout (minutes)</span>
        </label>
        <select
          className="select select-bordered"
          value={settings.sessionTimeout}
          onChange={(e) => handleSettingChange('sessionTimeout', e.target.value)}
        >
          <option value="15">15 minutes</option>
          <option value="30">30 minutes</option>
          <option value="60">1 hour</option>
          <option value="120">2 hours</option>
          <option value="480">8 hours</option>
        </select>
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Password Expiry (days)</span>
        </label>
        <select
          className="select select-bordered"
          value={settings.passwordExpiry}
          onChange={(e) => handleSettingChange('passwordExpiry', e.target.value)}
        >
          <option value="30">30 days</option>
          <option value="60">60 days</option>
          <option value="90">90 days</option>
          <option value="180">180 days</option>
          <option value="365">1 year</option>
          <option value="0">Never</option>
        </select>
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Max Login Attempts</span>
        </label>
        <select
          className="select select-bordered"
          value={settings.loginAttempts}
          onChange={(e) => handleSettingChange('loginAttempts', e.target.value)}
        >
          <option value="3">3 attempts</option>
          <option value="5">5 attempts</option>
          <option value="10">10 attempts</option>
          <option value="0">Unlimited</option>
        </select>
      </div>
    </div>
  );

  const renderApiSettings = () => (
    <div className="space-y-6">
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">API Rate Limit (requests/hour)</span>
        </label>
        <input
          type="number"
          className="input input-bordered"
          value={settings.apiRateLimit}
          onChange={(e) => handleSettingChange('apiRateLimit', e.target.value)}
        />
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">API Version</span>
        </label>
        <select
          className="select select-bordered"
          value={settings.apiVersion}
          onChange={(e) => handleSettingChange('apiVersion', e.target.value)}
        >
          <option value="v1">v1 (Legacy)</option>
          <option value="v2">v2 (Current)</option>
          <option value="v3">v3 (Beta)</option>
        </select>
      </div>

      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text font-semibold">Enable CORS</span>
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={settings.corsEnabled}
            onChange={(e) => handleSettingChange('corsEnabled', e.target.checked)}
          />
        </label>
        <label className="label">
          <span className="label-text-alt">Allow cross-origin resource sharing</span>
        </label>
      </div>

      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text font-semibold">Debug Mode</span>
          <input
            type="checkbox"
            className="toggle toggle-warning"
            checked={settings.debugMode}
            onChange={(e) => handleSettingChange('debugMode', e.target.checked)}
          />
        </label>
        <label className="label">
          <span className="label-text-alt text-warning">⚠️ Only enable for development</span>
        </label>
      </div>

      <div className="card bg-base-200">
        <div className="card-body">
          <h3 className="card-title text-sm">API Endpoints</h3>
          <div className="text-xs space-y-1 font-mono">
            <div>GET /api/{settings.apiVersion}/users</div>
            <div>POST /api/{settings.apiVersion}/auth/login</div>
            <div>PUT /api/{settings.apiVersion}/users/:id</div>
            <div>DELETE /api/{settings.apiVersion}/users/:id</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBackupSettings = () => (
    <div className="space-y-6">
      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text font-semibold">Enable Auto Backup</span>
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={settings.autoBackup}
            onChange={(e) => handleSettingChange('autoBackup', e.target.checked)}
          />
        </label>
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Backup Frequency</span>
        </label>
        <select
          className="select select-bordered"
          value={settings.backupFrequency}
          onChange={(e) => handleSettingChange('backupFrequency', e.target.value)}
          disabled={!settings.autoBackup}
        >
          <option value="hourly">Every Hour</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Backup Retention (days)</span>
        </label>
        <select
          className="select select-bordered"
          value={settings.backupRetention}
          onChange={(e) => handleSettingChange('backupRetention', e.target.value)}
          disabled={!settings.autoBackup}
        >
          <option value="7">7 days</option>
          <option value="30">30 days</option>
          <option value="90">90 days</option>
          <option value="365">1 year</option>
        </select>
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Backup Location</span>
        </label>
        <select
          className="select select-bordered"
          value={settings.backupLocation}
          onChange={(e) => handleSettingChange('backupLocation', e.target.value)}
          disabled={!settings.autoBackup}
        >
          <option value="local">Local Storage</option>
          <option value="cloud">Cloud Storage</option>
          <option value="both">Both</option>
        </select>
      </div>

      <div className="flex gap-2">
        <button className="btn btn-outline btn-sm">
          💾 Backup Now
        </button>
        <button className="btn btn-outline btn-sm">
          🔄 Restore
        </button>
        <button className="btn btn-outline btn-sm">
          📋 View Backups
        </button>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general': return renderGeneralSettings();
      case 'appearance': return renderAppearanceSettings();
      case 'notifications': return renderNotificationSettings();
      case 'security': return renderSecuritySettings();
      case 'api': return renderApiSettings();
      case 'backup': return renderBackupSettings();
      default: return renderGeneralSettings();
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-base-content">Settings</h1>
          <p className="text-base-content/60 mt-1">Configure your application settings</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-outline btn-sm" onClick={handleReset}>
            🔄 Reset
          </button>
          <button className="btn btn-primary btn-sm" onClick={handleSave}>
            💾 Save Changes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="card bg-base-100 shadow-sm border lg:col-span-1">
          <div className="card-body p-4">
            <ul className="menu menu-vertical space-y-1">
              {tabs.map((tab) => (
                <li key={tab.id}>
                  <a
                    className={`${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Settings Content */}
        <div className="card bg-base-100 shadow-sm border lg:col-span-3">
          <div className="card-body">
            <h2 className="card-title mb-6">
              {tabs.find(tab => tab.id === activeTab)?.icon}
              {tabs.find(tab => tab.id === activeTab)?.name} Settings
            </h2>
            {renderTabContent()}
          </div>
        </div>
      </div>

      {/* Save Success Modal */}
      {showSaveModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <div className="text-center">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="font-bold text-lg">Settings Saved!</h3>
              <p className="py-4">Your changes have been saved successfully.</p>
            </div>
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg text-warning">Reset Settings</h3>
            <p className="py-4">
              Are you sure you want to reset all settings to default values? 
              This action cannot be undone.
            </p>
            <div className="modal-action">
              <button className="btn" onClick={() => setShowResetModal(false)}>Cancel</button>
              <button className="btn btn-warning" onClick={confirmReset}>Reset</button>
            </div>
          </div>
        </div>
      )}

      {/* Settings Info Card */}
      <div className="card bg-info text-info-content">
        <div className="card-body">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <h3 className="font-bold">Pro Tip</h3>
              <p className="text-sm">
                Most settings take effect immediately, but some changes (like API settings) 
                may require a server restart to fully apply.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;