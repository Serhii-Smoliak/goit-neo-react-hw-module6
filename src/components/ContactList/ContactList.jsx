import { useMemo } from 'react';
import { useContacts } from '@/redux/contactsSlice.js';
import { useFilterName } from '@/redux/filtersSlice.js';
import Contact from '../Contact/Contact';
import style from './ContactList.module.css';

const ContactList = () => {
  const contacts = useContacts();
  const filter = useFilterName();

  const visibleContacts = useMemo(() => {
    const query = filter.trim().toLowerCase();
    if (!query) return contacts;
    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(query)
    );
  }, [contacts, filter]);

  return (
    <ul className={style.container}>
      {visibleContacts.map((contact) => (
        <Contact key={contact.id} contact={contact} />
      ))}
    </ul>
  );
};

export default ContactList;
