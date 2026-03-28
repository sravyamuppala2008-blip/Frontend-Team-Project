import React, { useState, useMemo, useEffect } from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Download, RefreshCw, Calendar, Tag, Plus } from 'lucide-react';
import { generateMockReportData, TIMEFRAMES } from '../../utils/mockData';
import { StatCard, FilterItem, DataTable } from './SharedComponents';
import './ReportView.css';

const ReportView = ({ title, type }) => {
    const [params, setParams] = useState({
        timeframe: 'month',
        category: 'all',
    });
    const [loading, setLoading] = useState(false);
    const [reportData, setReportData] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        value: '',
        secondary: ''
    });

    const fetchData = async () => {
        setLoading(true);
        try {
            const result = await generateMockReportData({ ...params, type });
            setReportData(result);
        } catch (error) {
            console.error("Failed to fetch report", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [type]);

    const performanceTrend = useMemo(() => {
        if (!reportData) return 0;
        const last = reportData.data[reportData.data.length - 1].value;
        const first = reportData.data[0].value;
        const diff = last - first;
        return ((diff / first) * 100).toFixed(1);
    }, [reportData]);

    const formatYAxis = (val) => {
        if (type === 'students') return `${val}%`;
        return `$${val >= 1000 ? (val / 1000).toFixed(0) + 'k' : val}`;
    };

    const handleAddData = (e) => {
        e.preventDefault();
        const newDataPoint = {
            date: formData.date,
            value: parseFloat(formData.value),
            secondary: parseFloat(formData.secondary),
            active: Math.floor(Math.random() * 100) + 20
        };

        setReportData(prev => ({
            ...prev,
            data: [...prev.data, newDataPoint].sort((a, b) => new Date(a.date) - new Date(b.date))
        }));

        setIsModalOpen(false);
        setFormData({
            date: new Date().toISOString().split('T')[0],
            value: '',
            secondary: ''
        });
    };

    const isAddEnabled = type === 'sales' || type === 'students';

    return (
        <div className="report-view">
            <header className="report-header">
                <div>
                    <h1>{title}</h1>
                    <p className="subtitle">Real-time performance analytics for {title.toLowerCase()}</p>
                </div>
                <div className="header-actions">
                    {isAddEnabled && (
                        <button className="btn-accent" onClick={() => setIsModalOpen(true)}>
                            <Plus size={18} />
                            Add Data
                        </button>
                    )}
                    <button className="btn-secondary" onClick={fetchData} disabled={loading}>
                        <RefreshCw size={18} className={loading ? 'spin' : ''} />
                        Refresh
                    </button>
                    <button className="btn-primary">
                        <Download size={18} />
                        Export PDF
                    </button>
                </div>
            </header>

    <section className="controls-bar glass">
        <FilterItem label="Timeframe" icon={Calendar}>
            <select
                value={params.timeframe}
                onChange={(e) => setParams({ ...params, timeframe: e.target.value })}
            >
                {TIMEFRAMES.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
            </FilterItem>

            
            <FilterItem label="Category" icon={Tag}>
                    <select
                        value={params.category}
                        onChange={(e) => setParams({ ...params, category: e.target.value })}
                    >
                        <option value="all">All Categories</option>
                        <option value="enterprise">Enterprise</option>
                        <option value="smb">SMB</option>
                        <option value="consumer">Consumer</option>
                    </select>
                </FilterItem>

                <button className="btn-accent" onClick={fetchData} disabled={loading}>
                    {loading ? 'Analyzing...' : 'Apply Filters'}
                </button>
            </section>

            {loading ? (
                <div className="report-skeleton">
                    <div className="skeleton-card" />
                    <div className="skeleton-chart" />
                </div>
            ) : reportData && (
                <div className="report-content">
                    <div className="stats-grid">
                        <StatCard
                            label={reportData.summary.primaryLabel}
                            value={reportData.summary.primaryValue}
                            delta={`${reportData.summary.growth} trend`}
                            type="positive"
                        />
                        <StatCard
                            label={reportData.summary.secondaryLabel}
                            value={reportData.summary.secondaryValue}
                            delta={`${reportData.summary.trendType}`}
                            type="positive"
                            delay="0.1s"
                        />
                        <StatCard
                            label={reportData.summary.tertiaryLabel || "Performance Trend"}
                            value={reportData.summary.tertiaryValue || `${performanceTrend}%`}
                            delta={performanceTrend > 0 ? 'Improving' : 'Declining'}
                            delay="0.2s"
                        />
                    </div>

                    <div className="chart-container glass">
                        <div className="chart-header">
                            <h3>{reportData.summary.primaryLabel} Progression</h3>
                        </div>
                        <div className="chart-wrapper">
                            <ResponsiveContainer width="100%" height={350}>
                                <AreaChart data={reportData.data}>
                                    <defs>
                                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                    <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis
                                        stroke="var(--text-muted)"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={formatYAxis}
                                    />
                                    <Tooltip contentStyle={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '8px', color: '#fff' }} />
                                    <Area type="monotone" dataKey="value" stroke="var(--accent-primary)" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
                                    {type === 'students' && (
                                        <Area type="monotone" dataKey="secondary" stroke="var(--accent-secondary)" fill="transparent" strokeDasharray="5 5" strokeWidth={2} />
                                    )}
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <DataTable data={reportData.data} type={type} />
                </div>
            )}

            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content glass">
                        <div className="modal-header">
                            <h2>Add {type === 'students' ? 'Student' : 'Sales'} Data</h2>
                            <p className="subtitle">Enter new metrics for this report</p>
                        </div>
                        <form onSubmit={handleAddData}>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label>Date</label>
                                    <input
                                        type="date"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>{type === 'students' ? 'Average Mark (%)' : 'Revenue ($)'}</label>
                                    <input
                                        type="number"
                                        placeholder="Enter value"
                                        value={formData.value}
                                        onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>{type === 'students' ? 'Attendance (%)' : 'Transactions'}</label>
                                    <input
                                        type="number"
                                        placeholder="Enter secondary value"
                                        value={formData.secondary}
                                        onChange={(e) => setFormData({ ...formData, secondary: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                                <button type="submit" className="btn-primary">Add Entry</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReportView;
