import React from 'react';

const TabNavigation = ({ activeTab, handleTabChange }) => {
  return (
    <div className="tabs-container mb-6 md:mb-8">
      <div className="tabs-wrapper">
        <button
          className={`tab-btn ${activeTab === "history" ? "active" : ""}`}
          onClick={() => handleTabChange("history")}
        >
          Sejarah
        </button>
        <button
          className={`tab-btn ${activeTab === "vision" ? "active" : ""}`}
          onClick={() => handleTabChange("vision")}
        >
          Visi
        </button>
        <button
          className={`tab-btn ${activeTab === "mission" ? "active" : ""}`}
          onClick={() => handleTabChange("mission")}
        >
          Misi
        </button>
      </div>
      <div
        className="tab-indicator"
        style={{
          left:
            activeTab === "history"
              ? "0%"
              : activeTab === "vision"
              ? "33.33%"
              : "66.66%",
        }}
      ></div>
    </div>
  );
};

export default TabNavigation;