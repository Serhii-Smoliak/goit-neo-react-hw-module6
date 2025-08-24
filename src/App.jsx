import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import './App.css';
import ContactForm from './components/ContactForm/ContactForm';
import ContactList from './components/ContactList/ContactList';
import ContactListEmpty from './components/ContactListEmpty/ContactListEmpty';
import SearchResultEmpty from './components/SearchResultEmpty/SearchResultEmpty';
import SearchBox from './components/SearchBox/SearchBox';
import { selectContacts } from './redux/contactsSlice';
import { selectFilterName } from './redux/filtersSlice';

function App() {
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectFilterName);

  const visibleContacts = useMemo(() => {
    const query = filter.trim().toLowerCase();
    if (!query) return contacts;
    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(query)
    );
  }, [contacts, filter]);

  return (
    <div className="container">
      <h1>Phonebook</h1>
      <ContactForm />
      <SearchBox />
      {visibleContacts.length > 0 ? (
        <ContactList />
      ) : filter ? (
        <SearchResultEmpty />
      ) : (
        <ContactListEmpty />
      )}
    </div>
  );
}

export default App;
