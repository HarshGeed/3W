import React, { useEffect, useState } from 'react';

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
    // eslint-disable-next-line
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
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-yellow-50 to-yellow-200">
      <div className="w-full max-w-xl h-screen bg-white rounded-2xl shadow-2xl p-8 flex flex-col justify-start overflow-y-auto">
        <h1 className="text-3xl font-bold text-center mb-6 text-yellow-700">Wealth Leaderboard</h1>
        <form onSubmit={handleAddUser} className="flex gap-2 mb-4">
          <input
            className="flex-1 border border-yellow-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="Add new user..."
            value={newUser}
            onChange={e => setNewUser(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-4 py-2 rounded"
            disabled={loading}
          >Add</button>
        </form>
        <div className="flex items-center gap-4 mb-6">
          <select
            className="flex-1 border border-yellow-300 rounded px-3 py-2"
            value={selectedUser}
            onChange={e => setSelectedUser(e.target.value)}
            disabled={loading}
          >
            {users.map(user => (
              <option key={user._id} value={user._id}>{user.name}</option>
            ))}
          </select>
          <button
            onClick={handleClaim}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-6 py-2 rounded shadow"
            disabled={loading || !selectedUser}
          >Claim</button>
        </div>
        {claimResult !== null && (
          <div className="text-center mb-4 text-lg font-semibold text-green-600">
            +{claimResult} points awarded!
          </div>
        )}
        <div className="overflow-y-auto flex-1">
          <table className="min-w-full text-center">
            <thead>
              <tr className="bg-yellow-100">
                <th className="py-2 px-4">Rank</th>
                <th className="py-2 px-4">User</th>
                <th className="py-2 px-4">Points</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((user, idx) => (
                <tr
                  key={user._id}
                  className={
                    idx === 0
                      ? 'bg-yellow-200 font-bold'
                      : idx === 1
                      ? 'bg-gray-200 font-semibold'
                      : idx === 2
                      ? 'bg-orange-100 font-semibold'
                      : 'bg-white'
                  }
                >
                  <td className="py-2 px-4">
                    {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}
                  </td>
                  <td className="py-2 px-4">{user.name}</td>
                  <td className="py-2 px-4">{user.totalPoints}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 text-gray-500 text-sm text-center">Built by Harsh Kumar Geed</div>
      </div>
    </div>
  );
};

export default App;