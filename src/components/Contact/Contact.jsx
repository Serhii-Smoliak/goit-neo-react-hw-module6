import { FaUser } from 'react-icons/fa6';
import { FaPhoneAlt } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { deleteContact as deleteContactAction } from '../../redux/contactsSlice';
import style from './Contact.module.css';

const Contact = ({ contact }) => {
  const dispatch = useDispatch();

  const onDelete = () => dispatch(deleteContactAction(contact.id));

  return (
    <li className={style.container}>
      <div className={style.item}>
        <p>
          <FaUser size="24" />
          {contact.name}
        </p>
        <p>
          <FaPhoneAlt size="24" />
          {contact.number}
        </p>
      </div>
      <button type="button" className={style.button} onClick={onDelete}>
        Delete
      </button>
    </li>
  );
};

export default Contact;
