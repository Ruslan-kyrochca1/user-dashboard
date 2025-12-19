import FormButton from '../../components/FormButton/FormButton';
import FormInput from '../../components/FormInput/FormInput';
import { publicRoutes } from '../../routes/publicRoutes';
import { useNavigate } from 'react-router-dom';

const SettingsDashboard = () => {
  const navigator = useNavigate();
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const newData = {
      name: formData.get('name'),
      email: formData.get('email'),
    };

    localStorage.setItem('user', JSON.stringify(newData));
    navigator(publicRoutes.dashboard);
  };
  return (
    <form onSubmit={handleSubmit}>
      <FormInput name="name" type="text" label="Name" />
      <FormInput name="email" type="email" label="Email" />
      <FormButton text="Изменить данные" type="submit" />
    </form>
  );
};

export default SettingsDashboard;
