import classes from './FormButton.module.scss';

const FormButton = ({ text, type }: { text: string; type: 'submit' | 'reset' | 'button' }) => {
  return (
    <button type={type} className={classes.button}>
      {text}
    </button>
  );
};

export default FormButton;
