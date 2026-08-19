import { useState } from 'react';
import './App.css';

export default function App() {
  const [activeDashboard, setActiveDashboard] = useState(null);
  const dashboardColors = {
    raise: '#ff7062',
    status: '#4facf7',
    budget: '#20c997',
    accomplishments: '#a27bee',
    alerts: '#f5a623'
  };
  return (
  <div>
     
      <nav className="navbar">
        
        <div className="nav-left-side">
          <img src="https://plus.unsplash.com/premium_photo-1666739388124-6c2889490aa7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bG9nbyUyMG9mJTIwZml4aW5nfGVufDB8fDB8fHww" alt="Corp Logo" className="nav-logo" />
          <h1 className="nav-title">Public Grievance manager</h1>
        </div>

        
        <div className="nav-right-side">
          
          <button className="nav-tab">HOME</button>
          <button className="login-btn">ADMIN_LOGIN</button>
          
          <button className="lang-icon-btn" title="Change Language">
            <img 
              src="/en-hi.png" 
              alt="English to Hindi Translation" 
              className="lang-symbol-img" 
            />
          </button>
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80" alt="User Profile" className="profile-icon" />
        </div>
      </nav>

      <section className="image-feed-container">
        <div className="image-photo">
          <img 
            src="https://images.unsplash.com/photo-1667646639408-b320d58836e5?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="SOLVING THEM ALL!!" 
            className="feed-image" 
          />
          <div className="image-overlay">
            <p>Track ongoing municipal projects,community infrastructure improvements,progress of filed requests and budget allocation.</p>
            <button className="overlay-btn">File Complaint Report</button>
          </div>
        </div>
        
        <div className="image-photo">
          <img 
            src="https://images.unsplash.com/photo-1634936437454-1fb75ed042d6?q=80&w=2060&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Potholes" 
            className="feed-image" 
          />
          <div className="image-overlay">
            <p>Witnessing potholes? Help us fix those potholed roads faster.</p>
            <button className="overlay-btn">File Complaint Report</button>
          </div>
        </div>
        
        <div className="image-photo">
          <img 
            src="https://i.pinimg.com/1200x/90/91/87/909187ed17169788189590c5272ac9e1.jpg" 
            alt="Downed lines" 
            className="feed-image" 
          />
          <div className="image-overlay">
            <p>Heavy rain and thunderstorms again brought poles down?Stay away and report immediately.</p>
            <button className="overlay-btn">File Complaint Report</button>
          </div>
        </div>

        <div className="image-photo">
          <img 
            src="https://images.unsplash.com/photo-1617494532490-297fc0eb515e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="water logging" 
            className="feed-image" 
          />
          <div className="image-overlay">
            <p>Request for immediate clearance of waterlogged streets at your location.</p>
            <button className="overlay-btn">File Complaint Report</button>
          </div>
        </div>

        <div className="image-photo">
          <img 
            src="https://images.unsplash.com/photo-1602262442764-c14f8db98045?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Garbage piles" 
            className="feed-image" 
          />
          <div className="image-overlay">
            <p>Request for immediate cleaning of garbage piles accumulation at a certain place..</p>
            <button className="overlay-btn">File Complaint Report</button>
          </div>
        </div>
      </section>
      
      <section className="category-section">
        <h2 className="section-title">Civic Action Dashboard</h2>
        <div className="grid">
          
          <button className="rect-design" style={{ backgroundColor: '#ff7062' }} onClick={() => setActiveDashboard('raise')}> 
            <span className="icon">📝</span>
            <span className="cat-name">Raise Complaint</span>
          </button>

          <button className="rect-design" style={{ backgroundColor: '#4facf7' }} onClick={() => setActiveDashboard('status')}> 
            <span className="icon">🔍</span>
            <span className="cat-name">Check Status</span>
          </button>

          <button className="rect-design" style={{ backgroundColor: '#20c997' }} onClick={() => setActiveDashboard('budget')}> 
            <span className="icon">📊</span>
            <span className="cat-name">Budget Status</span>
          </button>

          <button className="rect-design" style={{ backgroundColor: '#a27bee' }} onClick={() => setActiveDashboard('accomplishments')}> 
            <span className="icon">🏆</span>
            <span className="cat-name">Accomplishments</span>
          </button>

          <button className="rect-design" style={{ backgroundColor: '#f5a623' }} onClick={() => setActiveDashboard('alerts')}> 
            <span className="icon">🚨</span>
            <span className="cat-name">City Alerts</span>
          </button>

        </div>
      </section>
      
      {activeDashboard && (
        <section className="dashboard-container">
          
          
          {activeDashboard === 'raise' && (
            <div key={activeDashboard} className="dashboard-card" style={{ backgroundColor: dashboardColors[activeDashboard] }}>
              <h3>📝 Submit a New Grievance</h3>
              <p style={{ color: '#ffffff', marginBottom: '30px', fontSize: '1.1rem' }}>
                We will redirect you to the authorised corporations for all the civic issues. Click the button below to open the official submission form in a new tab.
              </p>
              <a 
                href="https://forms.google.com/your-form-link-here" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="action-btn solid"
                style={{ display: 'inline-block', textDecoration: 'none', backgroundColor: '#334155' }}
              >
                Open Grievance Form ↗
              </a>
            </div>
          )}

          
          {activeDashboard === 'status' && (
            <div key={activeDashboard} className="dashboard-card" style={{ backgroundColor: dashboardColors[activeDashboard] }}>
              <h3>🔍 Track Your Grievance</h3>
              <div className="search-bar">
                <input type="text" className="form-input" placeholder="Enter your 6-digit Grievance ID..." style={{ color: '#0f172a' }} />
                <button className="action-btn solid" style={{ backgroundColor: '#334155' }}>Track</button>
              </div>
              
              <div className="timeline">
                <div className="timeline-step completed">✔️ Submitted</div>
                <div className="timeline-step completed">✔️ Dept Assigned</div>
                <div className="timeline-step active">🚧 In Progress</div>
                <div className="timeline-step pending">⏳ Resolved</div>
              </div>
            </div>
          )}

          
          {activeDashboard === 'budget' && (
            <div key={activeDashboard} className="dashboard-card" style={{ backgroundColor: dashboardColors[activeDashboard] }}>
              <h3>📊 Participatory Budgeting</h3>
              <p>Remaining Monthly Allocation: <strong>₹12,00,000</strong></p>
              
              <div className="budget-poll">
                <h4>Vote on the next micro-project to fund:</h4>
                <div className="poll-option">
                  <span>Locality's Park Renovation (72% Funded)</span>
                  <div className="progress-bar"><div className="fill green-fill" style={{width: '72%'}}></div></div>
                  <button className="vote-btn">Vote</button>
                </div>
                <div className="poll-option">
                  <span>New LED Streetlights (36% Funded)</span>
                  <div className="progress-bar"><div className="fill blue-fill" style={{width: '36%'}}></div></div>
                  <button className="vote-btn">Vote</button>
                </div>
              </div>
            </div>
          )}

          
          {activeDashboard === 'accomplishments' && (
            <div key={activeDashboard} className="dashboard-card" style={{ backgroundColor: dashboardColors[activeDashboard] }}>
              <h3>🏆 Department Performance (This Month)</h3>
              <div className="scorecard-grid">
                <div className="scorecard">
                  <h2 style={{ color: '#a27bee' }}>542</h2>
                  <p style={{ color: '#000' }}>Issues Resolved</p>
                </div>
                <div className="scorecard">
                  <h2 style={{ color: '#a27bee' }}>1.4 Days</h2>
                  <p style={{ color: '#000' }}>Avg Resolution Time</p>
                </div>
              </div>
              <ul className="leaderboard" style={{ color: '#ffffff' }}>
                <li>🥇 Electricity Dept: 98% Resolution Rate</li>
                <li>🥈 Water & Sewage: 92% Resolution Rate</li>
                <li>🥉 Public Works: 88% Resolution Rate</li>
              </ul>
            </div>
          )}

          
          {activeDashboard === 'alerts' && (
            <div key={activeDashboard} className="dashboard-card" style={{ backgroundColor: dashboardColors[activeDashboard] }}>
              <h3>📢 Critical City Notices</h3>
              <ul className="alert-list">
                <li className="alert-item high-priority">🔴 <strong>WATER CUT:</strong> Sector 4 and 5 will face a water supply cut from 2 PM to 5 PM.</li>
                <li className="alert-item medium-priority">🟡 <strong>ROAD CLOSURE:</strong> City's Underpass closed for maintenance.</li>
                <li className="alert-item low-priority">🟢 <strong>COLLECTORATE OFFICE:</strong> Open budget planning meeting this Sunday.</li>
              </ul>
            </div>
          )}

        </section>
      )}
      
      <footer className="site-footer">
        <div className="footer-content">
          
          
          <div className="footer-col">
            <h4>Public Grievance Manager</h4>
            <p>Empowering citizens to actively participate in building a cleaner, safer, and more efficient infrastructure. Report, track, and resolve civic issues seamlessly.</p>
          </div>

          
          <div className="footer-col">
            <h4>General Information</h4>
            <ul>
              <li>🏢 Headquarters: Sector 4, Civic Center</li>
              <li>⏰ Office Hours: Mon-Sat, 9:00 AM - 5:00 PM</li>
              <li>📝 Nodal Officer: Public Works Department</li>
              <li>✉️ Email: support@civicmanager.gov</li>
            </ul>
          </div>

          
          <div className="footer-col">
            <h4>Emergency Helplines</h4>
            <ul>
              <li>📞 Municipal Toll-Free: 1800-111-2222</li>
              <li>🚓 Police Control Room: 123</li>
              <li>🚑 Ambulance Services: 194</li>
              <li>🚒 Fire Brigade: 121</li>
            </ul>
          </div>

        </div>
        
        
        <div className="footer-bottom">
          <p>&copy; 2026 Municipal Corporation. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}