import type { InputFormType } from '../../types/types';
import classes from './FormInput.module.scss';

const FormImput = ({ id, label, placeholder, type, name }: InputFormType) => {
  return (
    <>
      <label className={classes.label} htmlFor={id}>
        {label}
      </label>
      <input name={name} className={classes.input} type={type} id={id} placeholder={placeholder} />
    </>
  );
};

export default FormImput;
