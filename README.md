# GoIT React Homework #3 - Phonebook

This project is the third homework assignment within the GoIT React Developer program. It builds a fully functional Phonebook application featuring state management, form handling with Formik and Yup validation, unique ID generation via nanoid, search filtering, and data persistence with `localStorage`.

## 🚀 Live Demo
- [View Live Application on Vercel](https://goit-react-hw-03-chi-lake.vercel.app/)

## 🛠️ Components & Features Included
1. **ContactForm (`<ContactForm>`):** Implements a controlled form using **Formik** and **Yup** for strict input validations (minimum and maximum character constraints) and auto-generates unique IDs using **nanoid**.
2. **SearchBox (`<SearchBox>`):** Provides a live search filter input for filtering contacts by name case-insensitively.
3. **ContactList (`<ContactList>` & `<Contact>`):** Renders the filtered list of contact cards with delete action triggers.
4. **Local Storage Persistence:** Synchronizes the contacts state with `localStorage` via `useEffect` to retain entries across browser reloads.

## 📂 Project Structure
- `src/components/ContactForm/` — ContactForm component & CSS module
- `src/components/SearchBox/` — SearchBox component & CSS module
- `src/components/ContactList/` — ContactList component & CSS module
- `src/components/Contact/` — Contact component & CSS module
- `src/App.jsx` — Root component managing state, filtering, and local storage logic

## 🛠️ Technologies & Tools Used
- **React (v18+):** Functional components, `useState`, and `useEffect` hooks.
- **Form Management & Validation:** Formik & Yup.
- **ID Generator:** nanoid.
- **Bundler:** Vite.
- **Styling:** CSS Modules.
- **Deployment:** Vercel.