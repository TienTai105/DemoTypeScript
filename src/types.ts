export interface User {
  id: number;
  name: string;
  email: string;
}

export interface UserFormProps {
  onSubmit: (user: Omit<User, 'id'>) => void;
  initialData?: Omit<User, 'id'>;
}

export interface UserListProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}
