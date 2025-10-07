import React from 'react';
import type { User } from './types';

const UserList: React.FC<{
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}> = ({ users, onEdit, onDelete }) => {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={{ border: '1px solid #ccc', padding: 8 }}>ID</th>
          <th style={{ border: '1px solid #ccc', padding: 8 }}>Tên</th>
          <th style={{ border: '1px solid #ccc', padding: 8 }}>Email</th>
          <th style={{ border: '1px solid #ccc', padding: 8 }}>Hành động</th>
        </tr>
      </thead>
      <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td style={{ border: '1px solid #ccc', padding: 8 }}>{user.id}</td>
            <td style={{ border: '1px solid #ccc', padding: 8 }}>{user.name}</td>
            <td style={{ border: '1px solid #ccc', padding: 8 }}>{user.email}</td>
            <td style={{ border: '1px solid #ccc', padding: 8 }}>
              <button onClick={() => onEdit(user)} style={{ marginRight: 8 }}>Sửa</button>
              <button onClick={() => onDelete(user.id)}>Xóa</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserList;
