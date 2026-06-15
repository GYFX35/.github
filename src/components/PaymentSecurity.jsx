import React, { useState, useEffect } from 'react';
import './PaymentSecurity.css';

const PaymentSecurity = () => {
  const [statusData, setStatusData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch('/api/payment-security/status');
        if (response.ok) {
          const data = await response.json();
          setStatusData(data);
        } else {
          setError('Failed to fetch payment security status. Please log in.');
        }
      } catch (err) {
        setError('An error occurred while fetching security status.');
      }
    };
    fetchStatus();
  }, []);

  if (error) {
    return <div className="security-error">{error}</div>;
  }

  if (!statusData) {
    return <div className="security-loading">Loading security status...</div>;
  }

  return (
    <div className="payment-security-container">
      <h2>Payment Security Dashboard</h2>
      <div className="security-grid">
        <div className="security-item">
          <strong>Status:</strong> <span className="status-badge secure">{statusData.status}</span>
        </div>
        <div className="security-item">
          <strong>Last Audit:</strong> {statusData.last_audit}
        </div>
        <div className="security-item">
          <strong>Active Alerts:</strong> {statusData.alerts}
        </div>
        <div className="security-item">
          <strong>Encryption:</strong> {statusData.encryption}
        </div>
        <div className="security-item">
          <strong>PCI Compliance:</strong> {statusData.pci_compliance}
        </div>
      </div>
    </div>
  );
};

export default PaymentSecurity;
