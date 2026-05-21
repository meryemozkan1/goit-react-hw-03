import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import css from './ContactForm.module.css';

// Yup doğrulama şeması (Küçük harflerle name ve number)
const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, 'Too Short!')
    .max(50, 'Too Long!')
    .required('Required'),
  number: Yup.string()
    .min(3, 'Too Short!')
    .max(50, 'Too Long!')
    .required('Required'),
});

// Formik başlangıç değerleri (Buradaki anahtarlar küçük harfli olmalı)
const initialValues = {
  name: '',
  number: '',
};

const ContactForm = ({ onAdd }) => {
  const handleSubmit = (values, actions) => {
    // values nesnesi { name: "...", number: "..." } şeklinde App bileşenine gönderilir
    onAdd(values); 
    actions.resetForm(); // Ekleme sonrası formu temizler
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={ContactSchema}
    >
      <Form className={css.form}>
        <div className={css.fieldWrapper}>
          <label htmlFor="name">Name</label>
          {/* name="name" niteliği initialValues ile eşleşmelidir */}
          <Field className={css.input} type="text" name="name" id="name" />
          <ErrorMessage className={css.error} name="name" component="span" />
        </div>

        <div className={css.fieldWrapper}>
          <label htmlFor="number">Number</label>
          {/* name="number" niteliği initialValues ile eşleşmelidir */}
          <Field className={css.input} type="text" name="number" id="number" />
          <ErrorMessage className={css.error} name="number" component="span" />
        </div>

        <button className={css.btn} type="submit">
          Add contact
        </button>
      </Form>
    </Formik>
  );
};

export default ContactForm;