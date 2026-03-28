import React from 'react';

export const StatCard = ({ label, value, delta, type = 'neutral', delay = '0s' }) => (
    <div className="stat-card glass animate-in" style={{ animationDelay: delay }}>
        <span className="stat-label">{label}</span>
        <span className="stat-value">{value}</span>
        <span className={`stat-delta ${type}`}>{delta}</span>
    </div>
);

export const FilterItem = ({ label, icon: Icon, children }) => (
    <div className="control-group">
        <label><Icon size={14} /> {label}</label>
        {children}
    </div>
);

export const DataTable = ({ data, type }) => {
    const isStudent = type === 'students';
    const isSales = type === 'sales';
    const primaryLabel = isStudent ? "Avg. Mark" : isSales ? "Revenue" : "Value";
    const secondaryLabel = isStudent ? "Attendance" : isSales ? "Transactions" : "Secondary";
    const statusLabel = isStudent ? "Academic Standing" : "Performance Status";

    const formatValue = (val) => {
        if (!val && val !== 0) return '-';
        if (isStudent) return `${val}%`;
        if (isSales) return `$${val.toLocaleString()}`;
        return val.toLocaleString();
    };

    const getStatus = (val) => {
        if (isStudent) return val > 85 ? 'Excellent' : 'Good';
        if (isSales) return val > 4000 ? 'High Volume' : 'Steady';
        return 'Normal';
    };

    const getBadgeClass = (val) => {
        if (isStudent) return val > 85 ? 'success' : 'warning';
        if (isSales) return val > 4000 ? 'success' : 'neutral';
        return 'neutral';
    };

    return (
        <div className="table-container glass">
            <div className="table-header">
                <h3>Data Breakdown</h3>
            </div>
            <table className="report-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>{primaryLabel}</th>
                        <th>{secondaryLabel}</th>
                        <th>{statusLabel}</th>
                    </tr>
                </thead>
                <tbody>
                    {[...data].reverse().slice(0, 5).map((row, idx) => (
                        <tr key={idx}>
                            <td>{row.date}</td>
                            <td>{formatValue(row.value)}</td>
                            <td>{formatValue(row.secondary)}</td>
                            <td>
                                <span className={`badge ${getBadgeClass(row.value)}`}>
                                    {getStatus(row.value)}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
