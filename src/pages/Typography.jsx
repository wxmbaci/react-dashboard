import React, { useState } from 'react';

const Typography = () => {
    const [selectedFont, setSelectedFont] = useState('system');

    const fontStacks = [
        {
            name: 'System UI',
            key: 'system',
            stack: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            description: 'Modern system fonts for optimal performance'
        },
        {
            name: 'Inter',
            key: 'inter',
            stack: 'Inter, system-ui, sans-serif',
            description: 'Clean and highly legible'
        },
        {
            name: 'Roboto',
            key: 'roboto',
            stack: 'Roboto, system-ui, sans-serif',
            description: 'Google\'s signature typeface'
        },
        {
            name: 'Helvetica',
            key: 'helvetica',
            stack: 'Helvetica Neue, Helvetica, Arial, sans-serif',
            description: 'Classic Swiss typography'
        }
    ];

    const headingSizes = [
        { tag: 'h1', class: 'text-5xl', size: '48px', weight: 'font-bold' },
        { tag: 'h2', class: 'text-4xl', size: '36px', weight: 'font-bold' },
        { tag: 'h3', class: 'text-3xl', size: '30px', weight: 'font-bold' },
        { tag: 'h4', class: 'text-2xl', size: '24px', weight: 'font-semibold' },
        { tag: 'h5', class: 'text-xl', size: '20px', weight: 'font-semibold' },
        { tag: 'h6', class: 'text-lg', size: '18px', weight: 'font-semibold' }
    ];

    const textSizes = [
        { name: 'Extra Small', class: 'text-xs', size: '12px', usage: 'Captions, badges' },
        { name: 'Small', class: 'text-sm', size: '14px', usage: 'Helper text, labels' },
        { name: 'Base', class: 'text-base', size: '16px', usage: 'Body text, default' },
        { name: 'Large', class: 'text-lg', size: '18px', usage: 'Emphasized text' },
        { name: 'Extra Large', class: 'text-xl', size: '20px', usage: 'Large body text' },
        { name: '2XL', class: 'text-2xl', size: '24px', usage: 'Sub headings' },
        { name: '3XL', class: 'text-3xl', size: '30px', usage: 'Section titles' }
    ];

    const fontWeights = [
        { name: 'Thin', class: 'font-thin', weight: '100' },
        { name: 'Extra Light', class: 'font-extralight', weight: '200' },
        { name: 'Light', class: 'font-light', weight: '300' },
        { name: 'Normal', class: 'font-normal', weight: '400' },
        { name: 'Medium', class: 'font-medium', weight: '500' },
        { name: 'Semi Bold', class: 'font-semibold', weight: '600' },
        { name: 'Bold', class: 'font-bold', weight: '700' },
        { name: 'Extra Bold', class: 'font-extrabold', weight: '800' },
        { name: 'Black', class: 'font-black', weight: '900' }
    ];

    const textStyles = [
        { name: 'Italic', class: 'italic', sample: 'The quick brown fox jumps over the lazy dog.' },
        { name: 'Underline', class: 'underline', sample: 'The quick brown fox jumps over the lazy dog.' },
        { name: 'Line Through', class: 'line-through', sample: 'The quick brown fox jumps over the lazy dog.' },
        { name: 'No Underline', class: 'no-underline', sample: 'The quick brown fox jumps over the lazy dog.' },
        { name: 'Uppercase', class: 'uppercase', sample: 'The quick brown fox jumps over the lazy dog.' },
        { name: 'Lowercase', class: 'lowercase', sample: 'THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG.' },
        { name: 'Capitalize', class: 'capitalize', sample: 'the quick brown fox jumps over the lazy dog.' }
    ];

    return (
        <div className="p-6 space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold text-base-content">Typography</h1>
                <p className="text-base-content/60 mt-1">Font styles, sizes, and text formatting system</p>
            </div>

            {/* Font Families */}
            <div className="card bg-base-100 shadow-sm border">
                <div className="card-body">
                    <h2 className="card-title">Font Families</h2>
                    <p className="text-base-content/60 mb-6">
                        Available font stacks for different use cases
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {fontStacks.map((font) => (
                            <div
                                key={font.key}
                                className={`card cursor-pointer transition-all duration-200 hover:shadow-md ${selectedFont === font.key ? 'ring-2 ring-primary ring-offset-2' : 'border border-base-300'
                                    }`}
                                onClick={() => setSelectedFont(font.key)}
                            >
                                <div className="card-body">
                                    <h3 className="card-title text-lg" style={{ fontFamily: font.stack }}>
                                        {font.name}
                                    </h3>
                                    <p className="text-sm text-base-content/60">{font.description}</p>
                                    <div className="text-xs font-mono text-base-content/50 mt-2">
                                        {font.stack}
                                    </div>
                                    <div className="mt-4" style={{ fontFamily: font.stack }}>
                                        <p className="text-2xl">The quick brown fox</p>
                                        <p className="text-base">jumps over the lazy dog</p>
                                        <p className="text-sm">1234567890 !@#$%^&*()</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Headings */}
            <div className="card bg-base-100 shadow-sm border">
                <div className="card-body">
                    <h2 className="card-title">Headings</h2>
                    <p className="text-base-content/60 mb-6">
                        Hierarchical heading styles for content structure
                    </p>

                    <div className="space-y-6">
                        {headingSizes.map((heading) => (
                            <div key={heading.tag} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-lg bg-base-50">
                                <div className="sm:w-20">
                                    <span className="badge badge-outline">{heading.tag.toUpperCase()}</span>
                                </div>
                                <div className="flex-1">
                                    <div className={`${heading.class} ${heading.weight} text-base-content`}>
                                        Heading {heading.tag.slice(1)}
                                    </div>
                                </div>
                                <div className="text-right text-sm text-base-content/60 font-mono">
                                    <div>{heading.size}</div>
                                    <div>{heading.weight.replace('font-', '')}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Text Sizes */}
                <div className="card bg-base-100 shadow-sm border">
                    <div className="card-body">
                        <h2 className="card-title">Text Sizes</h2>
                        <div className="space-y-4">
                            {textSizes.map((text, index) => (
                                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-base-50">
                                    <div className="flex-1">
                                        <div className={`${text.class} text-base-content`}>
                                            Sample text in {text.name.toLowerCase()}
                                        </div>
                                        <div className="text-xs text-base-content/60 mt-1">
                                            {text.usage}
                                        </div>
                                    </div>
                                    <div className="text-right text-xs font-mono text-base-content/60">
                                        <div>{text.class}</div>
                                        <div>{text.size}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Font Weights */}
                <div className="card bg-base-100 shadow-sm border">
                    <div className="card-body">
                        <h2 className="card-title">Font Weights</h2>
                        <div className="space-y-3">
                            {fontWeights.map((weight, index) => (
                                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-base-50">
                                    <div className={`${weight.class} text-base-content flex-1`}>
                                        The quick brown fox jumps
                                    </div>
                                    <div className="text-right text-xs font-mono text-base-content/60">
                                        <div>{weight.class}</div>
                                        <div>{weight.weight}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Text Styles & Decorations */}
            <div className="card bg-base-100 shadow-sm border">
                <div className="card-body">
                    <h2 className="card-title">Text Styles & Decorations</h2>
                    <p className="text-base-content/60 mb-6">
                        Various text styling options for different contexts
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {textStyles.map((style, index) => (
                            <div key={index} className="p-4 rounded-lg bg-base-50">
                                <div className="flex justify-between items-center mb-2">
                                    <h3 className="font-semibold text-sm">{style.name}</h3>
                                    <code className="text-xs bg-base-200 px-2 py-1 rounded">{style.class}</code>
                                </div>
                                <p className={`${style.class} text-base-content`}>
                                    {style.sample}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Line Height & Letter Spacing */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card bg-base-100 shadow-sm border">
                    <div className="card-body">
                        <h2 className="card-title">Line Height</h2>
                        <div className="space-y-4">
                            <div className="p-4 rounded-lg bg-base-50">
                                <h3 className="font-semibold text-sm mb-2">Tight (leading-tight)</h3>
                                <p className="leading-tight text-base-content">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.
                                </p>
                            </div>

                            <div className="p-4 rounded-lg bg-base-50">
                                <h3 className="font-semibold text-sm mb-2">Normal (leading-normal)</h3>
                                <p className="leading-normal text-base-content">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.
                                </p>
                            </div>

                            <div className="p-4 rounded-lg bg-base-50">
                                <h3 className="font-semibold text-sm mb-2">Relaxed (leading-relaxed)</h3>
                                <p className="leading-relaxed text-base-content">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card bg-base-100 shadow-sm border">
                    <div className="card-body">
                        <h2 className="card-title">Letter Spacing</h2>
                        <div className="space-y-4">
                            <div className="p-4 rounded-lg bg-base-50">
                                <h3 className="font-semibold text-sm mb-2">Tighter (tracking-tighter)</h3>
                                <p className="tracking-tighter text-base-content">
                                    The quick brown fox jumps over the lazy dog
                                </p>
                            </div>

                            <div className="p-4 rounded-lg bg-base-50">
                                <h3 className="font-semibold text-sm mb-2">Normal (tracking-normal)</h3>
                                <p className="tracking-normal text-base-content">
                                    The quick brown fox jumps over the lazy dog
                                </p>
                            </div>

                            <div className="p-4 rounded-lg bg-base-50">
                                <h3 className="font-semibold text-sm mb-2">Wide (tracking-wide)</h3>
                                <p className="tracking-wide text-base-content">
                                    The quick brown fox jumps over the lazy dog
                                </p>
                            </div>

                            <div className="p-4 rounded-lg bg-base-50">
                                <h3 className="font-semibold text-sm mb-2">Widest (tracking-widest)</h3>
                                <p className="tracking-widest text-base-content uppercase text-sm">
                                    The quick brown fox
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Typography in Components */}
            <div className="card bg-base-100 shadow-sm border">
                <div className="card-body">
                    <h2 className="card-title">Typography in Components</h2>
                    <p className="text-base-content/60 mb-6">
                        How typography works within various UI components
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Cards */}
                        <div className="card bg-base-200 shadow-sm">
                            <div className="card-body">
                                <h3 className="card-title text-lg">Card Title</h3>
                                <p className="text-base-content/80 text-sm">
                                    This is a sample card with different text elements to show typography hierarchy.
                                </p>
                                <div className="card-actions justify-end">
                                    <button className="btn btn-primary btn-sm">Action</button>
                                </div>
                            </div>
                        </div>

                        {/* Lists */}
                        <div className="card bg-base-200 shadow-sm">
                            <div className="card-body">
                                <h3 className="card-title text-lg">List Items</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-center gap-2">
                                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                                        <span className="text-sm">Regular list item</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                                        <span className="text-sm font-semibold">Bold list item</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                                        <span className="text-xs text-base-content/60">Small muted item</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Forms */}
                        <div className="card bg-base-200 shadow-sm">
                            <div className="card-body">
                                <h3 className="card-title text-lg">Form Elements</h3>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-medium">Input Label</span>
                                    </label>
                                    <input type="text" placeholder="Placeholder text" className="input input-bordered input-sm" />
                                    <label className="label">
                                        <span className="label-text-alt text-xs">Helper text goes here</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Code Typography */}
            <div className="card bg-base-100 shadow-sm border">
                <div className="card-body">
                    <h2 className="card-title">Code Typography</h2>
                    <p className="text-base-content/60 mb-6">
                        Monospace fonts for code and technical content
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold mb-3">Inline Code</h3>
                            <div className="space-y-3">
                                <p>
                                    Use the <code className="bg-base-200 px-2 py-1 rounded text-sm font-mono">useState</code> hook for state management.
                                </p>
                                <p>
                                    The variable <code className="bg-base-200 px-2 py-1 rounded text-sm font-mono text-primary">isLoading</code> controls the loading state.
                                </p>
                                <p>
                                    Press <kbd className="kbd kbd-sm">⌘</kbd> + <kbd className="kbd kbd-sm">K</kbd> to open command palette.
                                </p>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-3">Code Block</h3>
                            <div className="mockup-code">
                                <pre data-prefix="1"><code>import React from 'react';</code></pre>
                                <pre data-prefix="2"><code>import {useState} from 'react';</code></pre>
                                <pre data-prefix="3" className="bg-warning text-warning-content"><code>const [count, setCount] = useState(0);</code></pre>
                                {/* <pre data-prefix="4"><code>return &lt;div&gt;{count}&lt;/div&gt;;</code></pre> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Typography Guidelines */}
            <div className="card bg-base-100 shadow-sm border">
                <div className="card-body">
                    <h2 className="card-title">Typography Guidelines</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                            <h3 className="font-semibold mb-3 text-success">✓ Do</h3>
                            <ul className="space-y-2 text-sm">
                                <li>• Use consistent font sizes across similar elements</li>
                                <li>• Maintain proper contrast ratios for readability</li>
                                <li>• Use font weights to create visual hierarchy</li>
                                <li>• Keep line length between 45-75 characters</li>
                                <li>• Use sentence case for most UI text</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-3 text-error">✗ Don't</h3>
                            <ul className="space-y-2 text-sm">
                                <li>• Mix too many different font sizes</li>
                                <li>• Use very thin fonts on colored backgrounds</li>
                                <li>• Make text too small (below 14px for body)</li>
                                <li>• Use all caps for long text blocks</li>
                                <li>• Ignore mobile readability</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-3 text-info">💡 Tips</h3>
                            <ul className="space-y-2 text-sm">
                                <li>• Test typography on actual devices</li>
                                <li>• Consider dyslexia-friendly fonts</li>
                                <li>• Use proper spacing between elements</li>
                                <li>• Ensure scalability for different screen sizes</li>
                                <li>• Consider internationalization needs</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Typography;