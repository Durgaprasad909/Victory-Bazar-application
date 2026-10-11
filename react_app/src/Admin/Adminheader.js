import React from "react";
import './Adminheader.css'

function Adminheader() {
    return (
        <header className="dashboard-header">

            <div className="header-logo">
                <h2>Victory Bazars</h2>
            </div>

            <nav className="header-nav">

                <button className="header-nav-btn">
                    Orders
                </button>

                <button className="header-nav-btn">
                    Items
                </button>
{/* 
                <button className="header-profile-btn">
                    Profile
                </button> */}

            </nav>

        </header>
    );
}

export default Adminheader;