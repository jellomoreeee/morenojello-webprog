import { useMemo, useState } from 'react';

const initialUsers = [
  {
    id: 1,
    firstName: 'John',
    lastName: 'Snow',
    email: 'john.snow@example.com',
    contact: '09171234567',
    age: 24,
    username: 'jsnow',
    status: 'active',
  },
  {
    id: 2,
    firstName: 'Cersei',
    lastName: 'Lannister',
    email: 'cersei.lannister@example.com',
    contact: '09179876543',
    age: 31,
    username: 'clannister',
    status: 'inactive',
  },
  {
    id: 3,
    firstName: 'Arya',
    lastName: 'Stark',
    email: 'arya.stark@example.com',
    contact: '09175556666',
    age: 21,
    username: 'astark',
    status: 'active',
  },
  {
    id: 4,
    firstName: 'Daenerys',
    lastName: 'Targaryen',
    email: 'daenerys.t@example.com',
    contact: '09174443333',
    age: 26,
    username: 'dtargaryen',
    status: 'active',
  },
];

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  contact: '',
  age: '',
  username: '',
  status: 'active',
};

const validateUser = (form) => {
  const errors = {};
  const required = ['firstName', 'lastName', 'email', 'contact', 'age', 'username'];

  required.forEach((field) => {
    if (!form[field].trim()) {
      errors[field] = 'This field is required.';
    }
  });

  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (form.contact && !/^\d{11}$/.test(form.contact)) {
    errors.contact = 'Contact number must be 11 digits.';
  }

  if (form.age && Number(form.age) < 18) {
    errors.age = 'Age must be 18 or above.';
  }

  if (form.username && /\s/.test(form.username)) {
    errors.username = 'Username must not contain spaces.';
  }

  return errors;
};

const UsersPage = () => {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const filteredUsers = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
      const matchesSearch = [user.firstName, user.lastName, user.email, user.username]
        .join(' ')
        .toLowerCase()
        .includes(keyword);

      return matchesStatus && matchesSearch;
    });
  }, [search, statusFilter, users]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateUser(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setUsers((current) => [
      ...current,
      {
        id: current.length + 1,
        ...form,
        age: Number(form.age),
      },
    ]);
    setForm(emptyForm);
  };

  const toggleStatus = (id) => {
    setUsers((current) =>
      current.map((user) =>
        user.id === id
          ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
          : user,
      ),
    );
  };

  return (
    <section className="users-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">User Management</p>
          <h1>Users</h1>
        </div>
        <button className="primary-action" type="submit" form="add-user-form">
          Add User
        </button>
      </div>

      <div className="user-toolbar">
        <label>
          <span>Search</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="First name, last name, email, username"
          />
        </label>
        <label>
          <span>Status</span>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="all">All users</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>
      </div>

      <div className="users-workspace">
        <article className="dashboard-panel users-panel">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>First name</th>
                <th>Last name</th>
                <th>Email</th>
                <th>Username</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.firstName}</td>
                  <td>{user.lastName}</td>
                  <td>{user.email}</td>
                  <td>{user.username}</td>
                  <td>
                    <span className={`status-pill ${user.status}`}>{user.status}</span>
                  </td>
                  <td>
                    <button className="table-action" type="button" onClick={() => toggleStatus(user.id)}>
                      {user.status === 'active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && <p className="empty-state">No users match your search.</p>}
        </article>

        <form className="dashboard-panel user-form" id="add-user-form" onSubmit={handleSubmit}>
          <h2>Add User</h2>
          {[
            ['firstName', 'First name'],
            ['lastName', 'Last name'],
            ['email', 'Email'],
            ['contact', 'Contact number'],
            ['age', 'Age'],
            ['username', 'Username'],
          ].map(([name, label]) => (
            <label key={name}>
              <span>{label}</span>
              <input
                name={name}
                type={name === 'age' ? 'number' : name === 'email' ? 'email' : 'text'}
                value={form[name]}
                onChange={handleChange}
              />
              {errors[name] && <small>{errors[name]}</small>}
            </label>
          ))}
          <label>
            <span>Status</span>
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </label>
        </form>
      </div>
    </section>
  );
};

export default UsersPage;
