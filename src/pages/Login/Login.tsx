import { useLocation, useNavigate } from 'react-router-dom';
import FormInput from '../../components/FormInput/FormInput';
import { publicRoutes } from '../../routes/publicRoutes';
import FormButton from '../../components/FormButton/FormButton';
import { useState } from 'react';

const Login = () => {
  const [error, setError] = useState('');
  const navigator = useNavigate();
  const location = useLocation();
  const fromPage = location.state?.from?.pathname || publicRoutes.dashboard;
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const newData = {
      email: formData.get('email'),
      name: formData.get('name'),
    };
    if (newData.email === '' || newData.name === '' || formData.get('password') === '') {
      setError('Заполните все поля');
      return;
    }
    localStorage.setItem('user', JSON.stringify(newData));
    localStorage.setItem('isAuthenticated', 'true');
    navigator(fromPage);
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <FormInput name="email" id="email" label="Email" placeholder="email" type="email" />
        <FormInput name="name" id="text" label="Name" placeholder="name" type="text" />
        <FormInput name="password" id="password" label="Password" type="text" />
        <FormButton type="submit" text="Войти" />
      </form>
      {error && <p>{error}</p>}
    </>
  );
};

export default Login;
