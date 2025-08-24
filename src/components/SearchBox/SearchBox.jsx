import { useDispatch, useSelector } from 'react-redux';
import { changeFilter } from '@/redux/filtersSlice.js';
import { selectFilterName } from '@/redux/filtersSlice.js';
import style from './SearchBox.module.css';

const SearchBox = () => {
  const dispatch = useDispatch();
  const filter = useSelector(selectFilterName);

  const onChange = (e) => dispatch(changeFilter(e.target.value));

  return (
    <div>
      <p>Find contacts by name</p>
      <input
        className={style.input}
        type="text"
        name="search"
        value={filter}
        onChange={onChange}
      />
    </div>
  );
};

export default SearchBox;
