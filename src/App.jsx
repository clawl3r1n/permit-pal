import { useState, useEffect } from 'react';
import { Upload, AlertCircle, CheckCircle, FileText, ChevronRight, Zap, ArrowRight, ShieldCheck, X } from 'lucide-react';
import './App.css';

function App() {
  const [stage, setStage] = useState('upload'); // upload | scanning | results
  const [progress, setProgress] = useState(0);
  const [scanMessage, setScanMessage] = useState('');
  const [file, setFile] = useState(null);

  const startScan = (uploadedFile) => {
    setFile(uploadedFile);
    setStage('scanning');
    
    const steps = [
      { msg: 'Scanning PDF structure...', duration: 800 },
      { msg: 'Identifying architectural layers...', duration: 1200 },
      { msg: 'Fetching local zoning codes (San Francisco, CA)...', duration: 1500 },
      { msg: 'Checking ADA compliance...', duration: 1000 },
      { msg: 'Verifying setback requirements...', duration: 900 },
      { msg: 'Finalizing report...', duration: 600 }
    ];

    let currentStep = 0;
    
    const runStep = () => {
      if (currentStep >= steps.length) {
        setStage('results');
        return;
      }
      
      const step = steps[currentStep];
      setScanMessage(step.msg);
      setProgress(((currentStep + 1) / steps.length) * 100);
      
      setTimeout(() => {
        currentStep++;
        runStep();
      }, step.duration);
    };

    runStep();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) startScan(droppedFile);
  };

  return (
    <div className="container">
      <header>
        <div className="logo">
          <ShieldCheck size={32} />
          <span>PermitPal</span>
        </div>
        <nav style={{ display: 'flex', gap: '2rem' }}>
          <a href="#" style={{ textDecoration: 'none', color: 'var(--text)' }}>Features</a>
          <a href="#" style={{ textDecoration: 'none', color: 'var(--text)' }}>Pricing</a>
          <button style={{ 
            background: 'var(--primary)', 
            color: 'white', 
            border: 'none', 
            padding: '0.5rem 1rem', 
            borderRadius: '0.5rem',
            fontWeight: '600',
            cursor: 'pointer'
          }}>Get Started</button>
        </nav>
      </header>

      <main>
        {stage === 'upload' && (
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem', lineHeight: '1.2' }}>
              Building Permits,<br/>
              <span style={{ color: 'var(--primary)' }}>Simplified by AI</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--secondary)', marginBottom: '3rem' }}>
              Upload your architectural plans. We scan for code violations, suggest fixes, 
              and auto-fill city forms in seconds.
            </p>

            <div 
              className="upload-zone"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => document.getElementById('file-input').click()}
            >
              <input 
                type="file" 
                id="file-input" 
                style={{ display: 'none' }} 
                onChange={(e) => e.target.files[0] && startScan(e.target.files[0])}
              />
              <Upload size={64} color="var(--primary)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Drop your plans here</h3>
              <p style={{ color: 'var(--secondary)' }}>Supports PDF, DWG, DXF</p>
            </div>
          </div>
        )}

        {stage === 'scanning' && (
          <div className="analyzing">
            <h2 style={{ marginBottom: '1rem' }}>Analyzing {file?.name}...</h2>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p style={{ marginTop: '1rem', color: 'var(--secondary)', fontStyle: 'italic' }}>
              {scanMessage}
            </p>
          </div>
        )}

        {stage === 'results' && (
          <div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '2rem' 
            }}>
              <h2>Analysis Report</h2>
              <button 
                onClick={() => setStage('upload')}
                style={{ 
                  background: 'none', 
                  border: '1px solid var(--border)', 
                  padding: '0.5rem 1rem', 
                  borderRadius: '0.5rem',
                  cursor: 'pointer' 
                }}
              >
                Scan Another File
              </button>
            </div>

            <div className="report-grid">
              <div className="card">
                <div style={{ 
                  display: 'flex', 
                  gap: '1rem', 
                  marginBottom: '1.5rem',
                  borderBottom: '1px solid var(--border)',
                  paddingBottom: '1rem'
                }}>
                  <div style={{ textAlign: 'center', flex: 1 }}>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--error)' }}>1</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>Critical Errors</div>
                  </div>
                  <div style={{ textAlign: 'center', flex: 1 }}>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--warning)' }}>2</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>Warnings</div>
                  </div>
                  <div style={{ textAlign: 'center', flex: 1 }}>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success)' }}>14</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>Checks Passed</div>
                  </div>
                </div>

                <div className="violation-list">
                  <div className="violation-item">
                    <div className="violation-icon">
                      <AlertCircle size={24} />
                    </div>
                    <div className="violation-content">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <span className="status-badge status-error">Critical</span>
                        <h4>Master Bath Doorway Width</h4>
                      </div>
                      <p style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }}>
                        Measured width: <strong>28 inches</strong>. ADA code requires minimum <strong>32 inches</strong> clear width.
                      </p>
                      <button className="fix-btn">
                        <Zap size={16} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'text-bottom' }} />
                        Auto-Fix: Widen to 32"
                      </button>
                    </div>
                  </div>

                  <div className="violation-item">
                    <div className="violation-icon" style={{ color: 'var(--warning)' }}>
                      <AlertCircle size={24} />
                    </div>
                    <div className="violation-content">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <span className="status-badge status-warning">Warning</span>
                        <h4>Staircase Rise Height</h4>
                      </div>
                      <p style={{ color: 'var(--secondary)' }}>
                        Rise is 7.8 inches. Maximum allowed is 7.75 inches. This is within tolerance but may be flagged.
                      </p>
                    </div>
                  </div>

                  <div className="violation-item" style={{ borderBottom: 'none' }}>
                    <div className="violation-icon" style={{ color: 'var(--warning)' }}>
                      <AlertCircle size={24} />
                    </div>
                    <div className="violation-content">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <span className="status-badge status-warning">Warning</span>
                        <h4>Electrical Outlet Spacing</h4>
                      </div>
                      <p style={{ color: 'var(--secondary)' }}>
                        Wall C (Kitchen) has a 14ft span without an outlet. Maximum spacing is 12ft.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="card">
                  <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FileText size={20} />
                    Ready to File?
                  </h3>
                  <p style={{ color: 'var(--secondary)', marginBottom: '1rem', fontSize: '0.875rem' }}>
                    Based on your plan, we've prepared the necessary forms for San Francisco Dept of Building Inspection.
                  </p>
                  <ul style={{ listStyle: 'none', marginBottom: '1.5rem' }}>
                    <li style={{ padding: '0.5rem 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                      <span>Form 3/8 (Alteration)</span>
                      <CheckCircle size={16} color="var(--success)" />
                    </li>
                    <li style={{ padding: '0.5rem 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                      <span>Title 24 Report</span>
                      <CheckCircle size={16} color="var(--success)" />
                    </li>
                  </ul>
                  <button style={{ 
                    width: '100%', 
                    padding: '0.75rem', 
                    background: 'var(--text)', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '0.5rem',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}>
                    Export & File ($500)
                  </button>
                </div>

                <div className="card" style={{ background: '#f0fdf4', borderColor: '#bbf7d0' }}>
                  <h3 style={{ color: '#166534', marginBottom: '0.5rem' }}>Project Savings</h3>
                  <p style={{ color: '#15803d' }}>
                    You saved roughly <strong>$1,500</strong> compared to hiring a manual permit expediter.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
