import { useEffect, useState } from 'react';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const getUsers = async () => {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users',
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Failed to load users (${response.status}).`);
        }

        const userList = await response.json();
        if (!Array.isArray(userList)) {
          throw new Error('The users response was not a list.');
        }

        setUsers(userList);
      } catch (requestError) {
        if (requestError instanceof Error && requestError.name === 'AbortError') {
          return;
        }

        setError('Unable to load users. Please try again later.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    getUsers();

    return () => controller.abort();
  }, []);

  return (
    <section className="users-section">
      <h2>User Names</h2>

      {isLoading && <p>Loading users...</p>}
      {error && <p role="alert">{error}</p>}

      {!isLoading && !error && (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <p>Name: {user.name}</p>
              <p>Email: {user.email}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default Users;