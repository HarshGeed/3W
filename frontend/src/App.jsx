import React, { useEffect, useState } from 'react';
import './App.css';

const API_BASE = 'http://localhost:5000/api/users';

const App = () => {
  const [users, setUsers] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const [newUser, setNewUser] = useState('');
  const [claimResult, setClaimResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
    fetchLeaderboard();
  }, []);

  const fetchUsers = async () => {
    const res = await fetch(API_BASE);
    const data = await res.json();
    setUsers(data);
    if (data.length > 0 && !selectedUser) setSelectedUser(data[0]._id);
  };

  const fetchLeaderboard = async () => {
    const res = await fetch(`${API_BASE}/leardboard`);
    const data = await res.json();
    setLeaderboard(data);
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!newUser.trim()) return;
    setLoading(true);
    await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newUser })
    });
    setNewUser('');
    await fetchUsers();
    await fetchLeaderboard();
    setLoading(false);
  };

  const handleClaim = async () => {
    if (!selectedUser) return;
    setLoading(true);
    const res = await fetch(`${API_BASE}/claim/${selectedUser}`, { method: 'POST' });
    const data = await res.json();
    setClaimResult(data.points);
    await fetchUsers();
    await fetchLeaderboard();
    setLoading(false);
    setTimeout(() => setClaimResult(null), 2000);
  };

  return (
    <div className="leaderboard-bg">
      <div className="leaderboard-container">
        <h1 className="leaderboard-title">Wealth Leaderboard</h1>
        <form onSubmit={handleAddUser} className="add-user-row">
          <input
            placeholder="Add new user..."
            value={newUser}
            onChange={e => setNewUser(e.target.value)}
            disabled={loading}
          />
          <button type="submit" disabled={loading}>Add</button>
        </form>
        <div className="user-select-row">
          <select
            value={selectedUser}
            onChange={e => setSelectedUser(e.target.value)}
            disabled={loading}
          >
            {users.map(user => (
              <option key={user._id} value={user._id}>{user.name}</option>
            ))}
          </select>
          <button onClick={handleClaim} disabled={loading || !selectedUser}>Claim</button>
        </div>
        {claimResult !== null && (
          <div className="claim-result">
            +{claimResult} points awarded!
          </div>
        )}
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>User</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((user, idx) => (
              <tr key={user._id} className={`rank-${idx + 1}`}>
                <td>
                  {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : user.rank}
                </td>
                <td>{user.name}</td>
                <td>{user.totalPoints}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="footer-note">Made with ❤️ using React</div>
    </div>
  );
};

export default App;