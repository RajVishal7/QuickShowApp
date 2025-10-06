// src/pages/Admin/Admin.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
// import AdminNavbar from '../../components/Admin/AdminNavbar'; // Optional: if you have an admin-specific navbar

const Admin = () => {
    return (
        <div>
            {/* <AdminNavbar /> If you have a specific navbar for admin */}
            <h2 style={{ padding: '20px', backgroundColor: '#f0f0f0', borderBottom: '1px solid #ddd' }}>Admin Panel Layout</h2>
            <Outlet /> {/* This is where the nested admin routes (Dashboard, AddShows, etc.) will render */}
        </div>
    );
};

export default Admin;