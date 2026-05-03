import React, { useState } from 'react'

const Settings = () => {
  const [settings, setSettings] = useState({
    geminiApiKey: localStorage.getItem('gemini_api_key') || '',
    autoFetchInterval: 5,
    minConfidence: 70,
    replySignature: 'AI Email Assistant',
    darkMode: false,
    emailNotifications: true
  })

  const [saving, setSaving] = useState(false)

  const handleSave = () => {
    setSaving(true)
    setTimeout(() => {
      localStorage.setItem('gemini_api_key', settings.geminiApiKey)
      alert('Settings saved successfully!')
      setSaving(false)
    }, 1000)
  }

  const handleChange = (key, value) => {
    setSettings({ ...settings, [key]: value })
  }

  return (
    <div style={{ maxWidth: '800px' }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', margin: 0, color: '#1f2937' }}>
          Settings
        </h1>
        <p style={{ color: '#6b7280', margin: '5px 0 0 0' }}>
          Configure your email agent preferences
        </p>
      </div>

      <div style={{
        background: 'white',
        borderRadius: '20px',
        border: '1px solid #e5e7eb',
        overflow: 'hidden'
      }}>
        {/* API Section */}
        <div style={{ padding: '24px', borderBottom: '1px solid #e5e7eb' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <span style={{ fontSize: '24px' }}>🔑</span>
            <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: '#1f2937' }}>API Configuration</h3>
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '8px', color: '#374151' }}>
              Gemini API Key
            </label>
            <input
              type="password"
              value={settings.geminiApiKey}
              onChange={(e) => handleChange('geminiApiKey', e.target.value)}
              placeholder="Enter your Gemini API key"
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '14px',
                outline: 'none',
                transition: 'all 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
            <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
              Get your API key from <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" style={{ color: '#667eea' }}>Google AI Studio</a>
            </p>
          </div>
        </div>

        {/* Processing Section */}
        <div style={{ padding: '24px', borderBottom: '1px solid #e5e7eb' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <span style={{ fontSize: '24px' }}>⚙️</span>
            <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: '#1f2937' }}>Processing Settings</h3>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '8px', color: '#374151' }}>
                Auto-Fetch Interval (minutes)
              </label>
              <input
                type="number"
                value={settings.autoFetchInterval}
                onChange={(e) => handleChange('autoFetchInterval', parseInt(e.target.value))}
                min="1"
                max="60"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '14px'
                }}
              />
            </div>
            
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '8px', color: '#374151' }}>
                Minimum Confidence Score (%)
              </label>
              <input
                type="number"
                value={settings.minConfidence}
                onChange={(e) => handleChange('minConfidence', parseInt(e.target.value))}
                min="0"
                max="100"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '14px'
                }}
              />
            </div>
          </div>
          
          <div style={{ marginTop: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '8px', color: '#374151' }}>
              Reply Signature
            </label>
            <input
              type="text"
              value={settings.replySignature}
              onChange={(e) => handleChange('replySignature', e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '14px'
              }}
            />
          </div>
        </div>

        {/* Preferences Section */}
        <div style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <span style={{ fontSize: '24px' }}>🎨</span>
            <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: '#1f2937' }}>Preferences</h3>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' }}>
            <div>
              <p style={{ fontWeight: '500', margin: 0, color: '#374151' }}>Dark Mode</p>
              <p style={{ fontSize: '12px', color: '#6b7280', margin: '2px 0 0 0' }}>Toggle dark/light theme</p>
            </div>
            <label style={{
              position: 'relative',
              display: 'inline-block',
              width: '50px',
              height: '26px'
            }}>
              <input
                type="checkbox"
                checked={settings.darkMode}
                onChange={(e) => handleChange('darkMode', e.target.checked)}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: 'absolute',
                cursor: 'pointer',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: settings.darkMode ? '#667eea' : '#ccc',
                borderRadius: '34px',
                transition: '0.3s'
              }}>
                <span style={{
                  position: 'absolute',
                  content: '""',
                  height: '20px',
                  width: '20px',
                  left: '3px',
                  bottom: '3px',
                  background: 'white',
                  borderRadius: '50%',
                  transition: '0.3s',
                  transform: settings.darkMode ? 'translateX(24px)' : 'translateX(0)'
                }}></span>
              </span>
            </label>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontWeight: '500', margin: 0, color: '#374151' }}>Email Notifications</p>
              <p style={{ fontSize: '12px', color: '#6b7280', margin: '2px 0 0 0' }}>Receive email notifications</p>
            </div>
            <label style={{
              position: 'relative',
              display: 'inline-block',
              width: '50px',
              height: '26px'
            }}>
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={(e) => handleChange('emailNotifications', e.target.checked)}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: 'absolute',
                cursor: 'pointer',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: settings.emailNotifications ? '#667eea' : '#ccc',
                borderRadius: '34px',
                transition: '0.3s'
              }}>
                <span style={{
                  position: 'absolute',
                  height: '20px',
                  width: '20px',
                  left: '3px',
                  bottom: '3px',
                  background: 'white',
                  borderRadius: '50%',
                  transition: '0.3s',
                  transform: settings.emailNotifications ? 'translateX(24px)' : 'translateX(0)'
                }}></span>
              </span>
            </label>
          </div>
        </div>

        {/* Save Button */}
        <div style={{ padding: '20px 24px', background: '#f9fafb', borderTop: '1px solid #e5e7eb' }}>
          <button
            onClick={handleSave}
            disabled={saving}
            style={{
              padding: '12px 24px',
              background: saving ? '#9ca3af' : 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: saving ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {saving ? '⏳ Saving...' : '💾 Save Settings'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings