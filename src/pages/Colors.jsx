import React, { useState } from 'react';

const Colors = () => {
    const [selectedColor, setSelectedColor] = useState('primary');

    const themeColors = [
        { name: 'Primary', key: 'primary', class: 'bg-primary text-primary-content' },
        { name: 'Secondary', key: 'secondary', class: 'bg-secondary text-secondary-content' },
        { name: 'Accent', key: 'accent', class: 'bg-accent text-accent-content' },
        { name: 'Neutral', key: 'neutral', class: 'bg-neutral text-neutral-content' },
        { name: 'Base-100', key: 'base-100', class: 'bg-base-100 text-base-content border border-base-300' },
        { name: 'Base-200', key: 'base-200', class: 'bg-base-200 text-base-content' },
        { name: 'Base-300', key: 'base-300', class: 'bg-base-300 text-base-content' }
    ];

    const semanticColors = [
        { name: 'Success', key: 'success', class: 'bg-success text-success-content', hex: '#10B981' },
        { name: 'Warning', key: 'warning', class: 'bg-warning text-warning-content', hex: '#F59E0B' },
        { name: 'Error', key: 'error', class: 'bg-error text-error-content', hex: '#EF4444' },
        { name: 'Info', key: 'info', class: 'bg-info text-info-content', hex: '#3B82F6' }
    ];

    const colorShades = {
        primary: ['#F0F9FF', '#E0F2FE', '#BAE6FD', '#7DD3FC', '#38BDF8', '#0EA5E9', '#0284C7', '#0369A1', '#075985', '#0C4A6E'],
        success: ['#ECFDF5', '#D1FAE5', '#A7F3D0', '#6EE7B7', '#34D399', '#10B981', '#059669', '#047857', '#065F46', '#064E3B'],
        warning: ['#FFFBEB', '#FEF3C7', '#FDE68A', '#FCD34D', '#FBBF24', '#F59E0B', '#D97706', '#B45309', '#92400E', '#78350F'],
        error: ['#FEF2F2', '#FECACA', '#FCA5A5', '#F87171', '#EF4444', '#DC2626', '#B91C1C', '#991B1B', '#7F1D1D', '#6F1C1C'],
        info: ['#EFF6FF', '#DBEAFE', '#BFDBFE', '#93C5FD', '#60A5FA', '#3B82F6', '#2563EB', '#1D4ED8', '#1E40AF', '#1E3A8A']
    };

    const ColorCard = ({ color, onClick, isSelected }) => (
        <div
            className={`card cursor-pointer transition-all duration-200 hover:shadow-lg ${isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
                }`}
            onClick={onClick}
        >
            <div className={`${color.class} h-24 rounded-t-lg flex items-center justify-center text-lg font-semibold`}>
                {color.name}
            </div>
            <div className="p-4 bg-base-100">
                <h3 className="font-semibold text-sm">{color.name}</h3>
                <p className="text-xs text-base-content/60">{color.key}</p>
                {color.hex && <p className="text-xs font-mono mt-1">{color.hex}</p>}
            </div>
        </div>
    );

    const ShadeCard = ({ shade, index }) => (
        <div className="flex flex-col items-center">
            <div
                className="w-16 h-16 rounded-lg shadow-sm border border-base-200"
                style={{ backgroundColor: shade }}
            ></div>
            <div className="text-center mt-2">
                <p className="text-xs font-mono">{shade}</p>
                <p className="text-xs text-base-content/60">{(index + 1) * 100}</p>
            </div>
        </div>
    );

    return (
        <div className="p-6 space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold text-base-content">Colors</h1>
                <p className="text-base-content/60 mt-1">Color palette and theming system</p>
            </div>

            {/* Color Palette Overview */}
            <div className="card bg-base-100 shadow-sm border">
                <div className="card-body">
                    <h2 className="card-title">Theme Colors</h2>
                    <p className="text-base-content/60 mb-6">
                        Primary colors used throughout the application theme
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
                        {themeColors.map((color) => (
                            <ColorCard
                                key={color.key}
                                color={color}
                                onClick={() => setSelectedColor(color.key)}
                                isSelected={selectedColor === color.key}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Semantic Colors */}
            <div className="card bg-base-100 shadow-sm border">
                <div className="card-body">
                    <h2 className="card-title">Semantic Colors</h2>
                    <p className="text-base-content/60 mb-6">
                        Colors with specific meaning for UI feedback
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {semanticColors.map((color) => (
                            <ColorCard
                                key={color.key}
                                color={color}
                                onClick={() => setSelectedColor(color.key)}
                                isSelected={selectedColor === color.key}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Color Shades */}
            {colorShades[selectedColor] && (
                <div className="card bg-base-100 shadow-sm border">
                    <div className="card-body">
                        <h2 className="card-title capitalize">{selectedColor} Color Shades</h2>
                        <p className="text-base-content/60 mb-6">
                            Different shades and tints of the selected color
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10 gap-4">
                            {colorShades[selectedColor].map((shade, index) => (
                                <ShadeCard key={index} shade={shade} index={index} />
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Color Usage Examples */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Buttons */}
                <div className="card bg-base-100 shadow-sm border">
                    <div className="card-body">
                        <h2 className="card-title">Buttons</h2>
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <button className="btn btn-primary">Primary</button>
                                <button className="btn btn-secondary">Secondary</button>
                                <button className="btn btn-accent">Accent</button>
                                <button className="btn btn-neutral">Neutral</button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <button className="btn btn-success">Success</button>
                                <button className="btn btn-warning">Warning</button>
                                <button className="btn btn-error">Error</button>
                                <button className="btn btn-info">Info</button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <button className="btn btn-outline btn-primary">Outline Primary</button>
                                <button className="btn btn-outline btn-secondary">Outline Secondary</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Badges & Tags */}
                <div className="card bg-base-100 shadow-sm border">
                    <div className="card-body">
                        <h2 className="card-title">Badges & Tags</h2>
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <span className="badge badge-primary">Primary</span>
                                <span className="badge badge-secondary">Secondary</span>
                                <span className="badge badge-accent">Accent</span>
                                <span className="badge badge-neutral">Neutral</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <span className="badge badge-success">Success</span>
                                <span className="badge badge-warning">Warning</span>
                                <span className="badge badge-error">Error</span>
                                <span className="badge badge-info">Info</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <span className="badge badge-outline badge-primary">Outline</span>
                                <span className="badge badge-ghost">Ghost</span>
                                <span className="badge badge-lg">Large</span>
                                <span className="badge badge-sm">Small</span>
                                <span className="badge badge-xs">Tiny</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Alerts */}
                <div className="card bg-base-100 shadow-sm border">
                    <div className="card-body">
                        <h2 className="card-title">Alerts</h2>
                        <div className="space-y-3">
                            <div className="alert alert-success">
                                <span>Success! Your action was completed.</span>
                            </div>
                            <div className="alert alert-warning">
                                <span>Warning! Please check your input.</span>
                            </div>
                            <div className="alert alert-error">
                                <span>Error! Something went wrong.</span>
                            </div>
                            <div className="alert alert-info">
                                <span>Info! Here's some helpful information.</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Progress & Stats */}
                <div className="card bg-base-100 shadow-sm border">
                    <div className="card-body">
                        <h2 className="card-title">Progress & Stats</h2>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <progress className="progress progress-primary w-full" value={70} max="100"></progress>
                                <progress className="progress progress-success w-full" value={40} max="100"></progress>
                                <progress className="progress progress-warning w-full" value={60} max="100"></progress>
                                <progress className="progress progress-error w-full" value={30} max="100"></progress>
                            </div>

                            <div className="stats shadow">
                                <div className="stat">
                                    <div className="stat-value text-primary">25.6K</div>
                                    <div className="stat-title">Downloads</div>
                                </div>
                                <div className="stat">
                                    <div className="stat-value text-success">89%</div>
                                    <div className="stat-title">Success Rate</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Color Accessibility */}
            <div className="card bg-base-100 shadow-sm border">
                <div className="card-body">
                    <h2 className="card-title">Color Accessibility</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold mb-3">Contrast Ratios</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between p-3 bg-primary text-primary-content rounded">
                                    <span>Primary on Primary Content</span>
                                    <span className="badge badge-success">AA</span>
                                </div>
                                <div className="flex justify-between p-3 bg-secondary text-secondary-content rounded">
                                    <span>Secondary on Secondary Content</span>
                                    <span className="badge badge-success">AAA</span>
                                </div>
                                <div className="flex justify-between p-3 bg-accent text-accent-content rounded">
                                    <span>Accent on Accent Content</span>
                                    <span className="badge badge-warning">A</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-3">Color Blind Friendly</h3>
                            <div className="space-y-2">
                                <div className="alert alert-info">
                                    <span>✓ Colors are distinguishable for deuteranopia</span>
                                </div>
                                <div className="alert alert-info">
                                    <span>✓ Colors are distinguishable for protanopia</span>
                                </div>
                                <div className="alert alert-warning">
                                    <span>⚠ Some colors may be hard to distinguish for tritanopia</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Colors;