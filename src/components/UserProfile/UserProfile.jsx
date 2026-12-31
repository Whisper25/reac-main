import PropTypes from "prop-types";
import { useState } from "react";
import styles from "./UserProfile.module.scss";
import { mdiThumbUp } from "@mdi/js";
import { mdiThumbDown } from "@mdi/js";
import Icon from "@mdi/react";
import cx from 'classnames';
const UserProfile = (props) => {
  const {
    user: { name = "Anonim", age = 100, email = "anonim@gmail.com" },
  } = props;
  const [IsSelect, setIsSelect] = useState(false);
  const [amount, setAmount] = useState(0);

  const [IsDelete, setIsDelete] = useState(false);

  const changeIsSelect = () => {
    setIsSelect(!IsSelect);
  };
  const addLike = (event) => {
    setAmount(amount + 1);
    event.stopPropagation();
  };
  const subLike = (event) => {
    event.stopPropagation();
    if (amount > 0) {
      setAmount(amount - 1);
    } else {
      setAmount(0);
    }
  };
  const changeIsDelete = () => {
    setIsDelete(true);
  };


  const articleClasses =cx(styles["user-profile"], {
   [styles['select']]: IsSelect,
    [styles['nonselect']]: !IsSelect
  })
  if (IsDelete) return null;

  return (
    <article
      onClick={changeIsSelect}
      className={articleClasses}
    >
      <button onClick={changeIsDelete}>X</button>
      <h2>name: <span>{name}</span></h2>
      <h3>age: {age}</h3>
      <p>email: {email}</p>
      <p className={styles.flex}>
        <span onClick={addLike}>
          <Icon path={mdiThumbUp} size={1} />
        </span>
        <span className={styles.amount}>{amount}</span>
        <span onClick={subLike}>
          <Icon path={mdiThumbDown} size={1} />
        </span>
      </p>
    </article>
  );
};
UserProfile.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    age: PropTypes.number,
    email: PropTypes.string.isRequired,
  }),
};
export default UserProfile;
