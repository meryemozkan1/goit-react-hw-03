import css from './Contact.module.css';

const Contact = ({ id, name, number, onDelete }) => {
  return (
    <div className={css.wrapper}>
      <div className={css.info}>
        <p className={css.text}>
          <span className={css.icon}>👤</span> {name}
        </p>
        <p className={css.text}>
          <span className={css.icon}>📞</span> {number}
        </p>
      </div>
      <button className={css.btn} type="button" onClick={() => onDelete(id)}>
        Delete
      </button>
    </div>
  );
};

export default Contact;