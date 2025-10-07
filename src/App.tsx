import { useState } from 'react';
import './App.css';
import UserForm from './UserForm';
import UserList from './UserList';
import type { User } from './types';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleAddUser = (user: Omit<User, 'id'>) => {
    setUsers(prev => [
      ...prev,
      { id: Date.now(), ...user }
    ]);
  };

  const handleEditUser = (user: Omit<User, 'id'>) => {
    if (!editingUser) return;
    setUsers(prev => prev.map(u => u.id === editingUser.id ? { ...u, ...user } : u));
    setEditingUser(null);
  };

  const handleDeleteUser = (id: number) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    if (editingUser?.id === id) setEditingUser(null);
  };

  const handleStartEdit = (user: User) => {
    setEditingUser(user);
  };

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: 16, background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #333', color: '#333' }}>
      <h2>Quản lý người dùng</h2>
      <UserForm
        onSubmit={editingUser ? handleEditUser : handleAddUser}
        initialData={editingUser ? { name: editingUser.name, email: editingUser.email } : undefined}
      />
      <UserList users={users} onEdit={handleStartEdit} onDelete={handleDeleteUser} />
    </div>
  );
}

export default App
