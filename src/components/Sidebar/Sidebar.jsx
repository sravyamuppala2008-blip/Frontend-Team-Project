import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    BarChart3,
    Users,
    Settings,
    LogOut,
    ChevronRight,
    GraduationCap
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const menuItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
        { name: 'Sales Report', icon: <BarChart3 size={20} />, path: '/report/sales' },
        { name: 'User Activity', icon: <Users size={20} />, path: '/report/usage' },
        { name: 'Students', icon: <GraduationCap size={20} />, path: '/report/students' },
    ];

    return (
        <aside className="sidebar glass">
            <div className="sidebar-header">
                <div className="logo-box">
                    <div className="logo-icon" />
                    <h2 className="gradient-text">NovaTrace</h2>
                </div>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                        <span className="icon-wrapper">{item.icon}</span>
                        <span className="nav-text">{item.name}</span>
                        <ChevronRight className="chevron" size={16} />
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-profile">
                    <div className="avatar">JD</div>
                    <div className="user-info">
                        <span className="name">John Doe</span>
                        <span className="role">Administrator</span>
                    </div>
                    <LogOut className="logout-icon" size={18} />
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
