import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Bluetooth, Radio, Wifi, Music, Film, Newspaper, Gamepad2, Power, Settings } from 'lucide-react';
import { MiSoundbarSettings } from '../types';

const DEFAULT_SETTINGS: MiSoundbarSettings = {
  deviceName: 'Mi Soundbar',
  model: 'MDZ-27-DI',
  isConnected: false,
  volume: 50,
  isMuted: false,
  inputSource: 'bluetooth',
  soundMode: 'standard',
  bassLevel: 50,
  trebleLevel: 50,
  lastUpdated: new Date().toISOString(),
};

interface MiSoundbarInterfaceProps {
  settings: MiSoundbarSettings;
  onSettingsChange: (settings: MiSoundbarSettings) => void;
}

export function MiSoundbarInterface({ settings, onSettingsChange }: MiSoundbarInterfaceProps) {
  const [localSettings, setLocalSettings] = useState<MiSoundbarSettings>(settings);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const updateSettings = (updates: Partial<MiSoundbarSettings>) => {
    const newSettings = {
      ...localSettings,
      ...updates,
      lastUpdated: new Date().toISOString(),
    };
    setLocalSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const handleVolumeChange = (value: number) => {
    updateSettings({ volume: value });
  };

  const toggleMute = () => {
    updateSettings({ isMuted: !localSettings.isMuted });
  };

  const toggleConnection = () => {
    updateSettings({ isConnected: !localSettings.isConnected });
  };

  const inputSources = [
    { id: 'bluetooth', label: 'Bluetooth', icon: Bluetooth },
    { id: 'aux', label: 'AUX', icon: Radio },
    { id: 'optical', label: 'Optical', icon: Wifi },
    { id: 'hdmi', label: 'HDMI', icon: Radio },
    { id: 'line-in', label: 'Line In', icon: Radio },
  ] as const;

  const soundModes = [
    { id: 'standard', label: 'Standard', icon: Settings },
    { id: 'music', label: 'Music', icon: Music },
    { id: 'movie', label: 'Movie', icon: Film },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'game', label: 'Game', icon: Gamepad2 },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Mi Soundbar Interface</h2>
            <p className="text-sm text-gray-500 mt-1">Model: {localSettings.model}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
              localSettings.isConnected
                ? 'bg-green-100 text-green-800'
                : 'bg-gray-100 text-gray-800'
            }`}>
              {localSettings.isConnected ? 'Connected' : 'Disconnected'}
            </div>
            <button
              onClick={toggleConnection}
              className={`p-3 rounded-lg transition-colors ${
                localSettings.isConnected
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              <Power className="h-5 w-5" />
            </button>
          </div>
        </div>

        {!localSettings.isConnected && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              Soundbar is disconnected. Click the power button to connect.
            </p>
          </div>
        )}
      </div>

      {/* Volume Control */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Volume Control</h3>
          <button
            onClick={toggleMute}
            disabled={!localSettings.isConnected}
            className={`p-2 rounded-lg transition-colors ${
              localSettings.isMuted
                ? 'bg-red-100 text-red-600'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {localSettings.isMuted ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">Master Volume</label>
              <span className="text-2xl font-bold text-red-600">
                {localSettings.isMuted ? 'Muted' : `${localSettings.volume}%`}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={localSettings.volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              disabled={!localSettings.isConnected || localSettings.isMuted}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">Bass</label>
              <span className="text-sm font-semibold text-gray-900">{localSettings.bassLevel}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={localSettings.bassLevel}
              onChange={(e) => updateSettings({ bassLevel: Number(e.target.value) })}
              disabled={!localSettings.isConnected}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">Treble</label>
              <span className="text-sm font-semibold text-gray-900">{localSettings.trebleLevel}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={localSettings.trebleLevel}
              onChange={(e) => updateSettings({ trebleLevel: Number(e.target.value) })}
              disabled={!localSettings.isConnected}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>
        </div>
      </div>

      {/* Input Source Selection */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Input Source</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {inputSources.map((source) => {
            const Icon = source.icon;
            return (
              <button
                key={source.id}
                onClick={() => updateSettings({ inputSource: source.id })}
                disabled={!localSettings.isConnected}
                className={`p-4 rounded-lg border-2 transition-all ${
                  localSettings.inputSource === source.id
                    ? 'border-red-600 bg-red-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <Icon className={`h-6 w-6 mx-auto mb-2 ${
                  localSettings.inputSource === source.id ? 'text-red-600' : 'text-gray-600'
                }`} />
                <p className={`text-sm font-medium ${
                  localSettings.inputSource === source.id ? 'text-red-600' : 'text-gray-700'
                }`}>
                  {source.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sound Mode Selection */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Sound Mode</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {soundModes.map((mode) => {
            const Icon = mode.icon;
            return (
              <button
                key={mode.id}
                onClick={() => updateSettings({ soundMode: mode.id })}
                disabled={!localSettings.isConnected}
                className={`p-4 rounded-lg border-2 transition-all ${
                  localSettings.soundMode === mode.id
                    ? 'border-red-600 bg-red-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <Icon className={`h-6 w-6 mx-auto mb-2 ${
                  localSettings.soundMode === mode.id ? 'text-red-600' : 'text-gray-600'
                }`} />
                <p className={`text-sm font-medium ${
                  localSettings.soundMode === mode.id ? 'text-red-600' : 'text-gray-700'
                }`}>
                  {mode.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Device Information */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Device Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-sm text-gray-600">Device Name</span>
            <span className="text-sm font-medium text-gray-900">{localSettings.deviceName}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-sm text-gray-600">Model</span>
            <span className="text-sm font-medium text-gray-900">{localSettings.model}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-sm text-gray-600">Input Source</span>
            <span className="text-sm font-medium text-gray-900 capitalize">{localSettings.inputSource}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-sm text-gray-600">Sound Mode</span>
            <span className="text-sm font-medium text-gray-900 capitalize">{localSettings.soundMode}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-sm text-gray-600">Last Updated</span>
            <span className="text-sm font-medium text-gray-900">
              {new Date(localSettings.lastUpdated).toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-sm text-gray-600">Status</span>
            <span className={`text-sm font-medium ${
              localSettings.isConnected ? 'text-green-600' : 'text-gray-600'
            }`}>
              {localSettings.isConnected ? 'Online' : 'Offline'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export { DEFAULT_SETTINGS };
