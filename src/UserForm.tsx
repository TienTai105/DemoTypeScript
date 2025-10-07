import React, { useState } from 'react';
import type { UserFormProps } from './types';

const UserForm: React.FC<UserFormProps> = ({ onSubmit, initialData }) => {
  const [name, setName] = useState(initialData?.name || '');
  const [email, setEmail] = useState(initialData?.email || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    onSubmit({ name, email });
    setName('');
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 16 }}>
      <input
        type="text"
        placeholder="Tên người dùng"
        value={name}
        onChange={e => setName(e.target.value)}
        required
        style={{ marginRight: 8, background: '#f9f9f9',color: '#333' }}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        style={{ marginRight: 8, background: '#f9f9f9', color: '#333' }}
      />
      <button type="submit">{initialData ? 'Cập nhật' : 'Thêm mới'}</button>
    </form>
  );
};

export default UserForm;
