import { createSlice, nanoid } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';

const initialState = {
  items: [],
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(contact) {
        const id = contact.id ?? nanoid();
        return { payload: { id, name: contact.name, number: contact.number } };
      },
    },
    deleteContact(state, action) {
      state.items = state.items.filter((c) => c.id !== action.payload);
    },
  },
});

export const selectContacts = (state) => state.contacts.items;

export const useContacts = () => useSelector(selectContacts);

export const { addContact, deleteContact } = contactsSlice.actions;

export default contactsSlice.reducer;
