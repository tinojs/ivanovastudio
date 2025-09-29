import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Input from '../common/components/input';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sessionStorage.setItem('auth_token', 'true');
    navigate('/');
  };

  const handleCredentialsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name;
    const value = e.target.value;

    if (name === 'username') {
      setUsername(value); 
    }
   else {
      setPassword(value);
    } 
  }


  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 300, margin: '2rem auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <h2>Login</h2>
      <Input label="Username" name='username' value={username} onChange={handleCredentialsChange} error={username ? '' : 'Username is required'}  >
      </Input>
      <Input label="Password" name='password' required value={password} type='password' onChange={handleCredentialsChange} error={password ? '' : 'Password is required'}  >
      </Input>

      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
