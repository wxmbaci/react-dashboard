import React, { useState, useEffect } from 'react';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  const usersPerPage = 10;

  // Mock data
  useEffect(() => {
    const mockUsers = [
      { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'active', lastActive: '2024-01-15', avatar: '👨‍💼' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'active', lastActive: '2024-01-14', avatar: '👩‍💻' },
      { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'Editor', status: 'inactive', lastActive: '2024-01-10', avatar: '👨‍🎨' },
      { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', role: 'User', status: 'active', lastActive: '2024-01-15', avatar: '👩‍🔬' },
      { id: 5, name: 'Tom Brown', email: 'tom@example.com', role: 'User', status: 'blocked', lastActive: '2024-01-05', avatar: '👨‍🏫' },
      { id: 6, name: 'Emily Davis', email: 'emily@example.com', role: 'Admin', status: 'active', lastActive: '2024-01-15', avatar: '👩‍💼' },
      { id: 7, name: 'Chris Lee', email: 'chris@example.com', role: 'Editor', status: 'active', lastActive: '2024-01-13', avatar: '👨‍💻' },
      { id: 8, name: 'Lisa Wang', email: 'lisa@example.com', role: 'User', status: 'inactive', lastActive: '2024-01-08', avatar: '👩‍🎨' },
      { id: 9, name: 'David Chen', email: 'david@example.com', role: 'User', status: 'active', lastActive: '2024-01-14', avatar: '👨‍🔬' },
      { id: 10, name: 'Anna Taylor', email: 'anna@example.com', role: 'Editor', status: 'active', lastActive: '2024-01-15', avatar: '👩‍🏫' },
      { id: 11, name: 'Robert Miller', email: 'robert@example.com', role: 'User', status: 'active', lastActive: '2024-01-12', avatar: '👨‍⚕️' },
      { id: 12, name: 'Michelle Garcia', email: 'michelle@example.com', role: 'Admin', status: 'blocked', lastActive: '2024-01-06', avatar: '👩‍⚕️' }
    ];
    setUsers(mockUsers);
    setFilteredUsers(mockUsers);
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           user.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterStatus === 'all' || user.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
    setFilteredUsers(filtered);
    setCurrentPage(1);
  }, [searchTerm, filterStatus, users]);

  // Pagination
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active': return <span className="badge badge-success">Active</span>;
      case 'inactive': return <span className="badge badge-warning">Inactive</span>;
      case 'blocked': return <span className="badge badge-error">Blocked</span>;
      default: return <span className="badge badge-ghost">{status}</span>;
    }
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'Admin': return <span className="badge badge-primary">Admin</span>;
      case 'Editor': return <span className="badge badge-secondary">Editor</span>;
      case 'User': return <span className="badge badge-outline">User</span>;
      default: return <span className="badge badge-ghost">{role}</span>;
    }
  };

  const handleDeleteUser = (user) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setUsers(users.filter(u => u.id !== selectedUser.id));
    setShowDeleteModal(false);
    setSelectedUser(null);
  };

  const handleStatusChange = (userId, newStatus) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: newStatus } : u));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content">Users Management</h1>
          <p className="text-base-content/60 mt-1">Manage user accounts and permissions</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowAddModal(true)}
        >
          ➕ Add New User
        </button>
      </div>

      {/* Filters and Search */}
      <div className="card bg-base-100 shadow-sm border">
        <div className="card-body">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="form-control w-full sm:w-auto">
              <input
                type="text"
                placeholder="Search users..."
                className="input input-bordered w-full sm:w-80"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="form-control w-full sm:w-auto">
              <select
                className="select select-bordered"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="blocked">Blocked</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button className="btn btn-outline btn-sm">
                📊 Export
              </button>
              <button className="btn btn-outline btn-sm">
                🔄 Refresh
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="card bg-base-100 shadow-sm border">
        <div className="card-body p-0">
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Last Active</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentUsers.map((user) => (
                  <tr key={user.id} className="hover">
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar placeholder">
                          <div className="bg-neutral-focus text-neutral-content rounded-full w-12">
                            <span className="text-xl">{user.avatar}</span>
                          </div>
                        </div>
                        <div>
                          <div className="font-bold">{user.name}</div>
                          <div className="text-sm text-base-content/60">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{getRoleBadge(user.role)}</td>
                    <td>{getStatusBadge(user.status)}</td>
                    <td>
                      <span className="text-sm text-base-content/60">{user.lastActive}</span>
                    </td>
                    <td>
                      <div className="dropdown dropdown-end">
                        <label tabIndex={0} className="btn btn-ghost btn-sm">
                          ⋯
                        </label>
                        <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
                          <li><a onClick={() => console.log('Edit', user.id)}>✏️ Edit</a></li>
                          <li><a onClick={() => console.log('View', user.id)}>👁️ View Details</a></li>
                          <li>
                            <details>
                              <summary>🔄 Change Status</summary>
                              <ul>
                                <li><a onClick={() => handleStatusChange(user.id, 'active')}>✅ Active</a></li>
                                <li><a onClick={() => handleStatusChange(user.id, 'inactive')}>⏸️ Inactive</a></li>
                                <li><a onClick={() => handleStatusChange(user.id, 'blocked')}>🚫 Blocked</a></li>
                              </ul>
                            </details>
                          </li>
                          <li><a onClick={() => console.log('Reset Password', user.id)}>🔑 Reset Password</a></li>
                          <li className="border-t pt-1">
                            <a className="text-error" onClick={() => handleDeleteUser(user)}>
                              🗑️ Delete
                            </a>
                          </li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-center">
        <div className="join">
          <button
            className="join-item btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            «
          </button>
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index + 1}
              className={`join-item btn ${currentPage === index + 1 ? 'btn-active' : ''}`}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}
          <button
            className="join-item btn"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            »
          </button>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Add New User</h3>
            <form className="space-y-4 mt-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Full Name</span>
                </label>
                <input type="text" className="input input-bordered" placeholder="Enter full name" />
              </div>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <input type="email" className="input input-bordered" placeholder="Enter email address" />
              </div>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Role</span>
                </label>
                <select className="select select-bordered">
                  <option>User</option>
                  <option>Editor</option>
                  <option>Admin</option>
                </select>
              </div>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <input type="password" className="input input-bordered" placeholder="Enter password" />
              </div>
            </form>
            
            <div className="modal-action">
              <button className="btn" onClick={() => setShowAddModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowAddModal(false)}>Add User</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg text-error">Delete User</h3>
            <p className="py-4">
              Are you sure you want to delete <strong>{selectedUser?.name}</strong>? 
              This action cannot be undone.
            </p>
            <div className="modal-action">
              <button className="btn" onClick={() => setShowDeleteModal(false)}>Cancel</button>
              <button className="btn btn-error" onClick={confirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Stats Footer */}
      <div className="stats shadow w-full">
        <div className="stat">
          <div className="stat-title">Total Users</div>
          <div className="stat-value">{users.length}</div>
        </div>
        
        <div className="stat">
          <div className="stat-title">Active Users</div>
          <div className="stat-value text-success">{users.filter(u => u.status === 'active').length}</div>
        </div>
        
        <div className="stat">
          <div className="stat-title">Inactive Users</div>
          <div className="stat-value text-warning">{users.filter(u => u.status === 'inactive').length}</div>
        </div>
        
        <div className="stat">
          <div className="stat-title">Blocked Users</div>
          <div className="stat-value text-error">{users.filter(u => u.status === 'blocked').length}</div>
        </div>
      </div>
    </div>
  );
};

export default Users;