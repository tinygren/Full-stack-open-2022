const Notification = ({ message }) => {
  if (!message) {
    return null;
  }

  const style = {
    border: "solid",
    padding: 10,
    borderWidth: 1,
    marginBottom: 10,
  };

  return (
    <div style={style} data-testid="notification">
      {message}
    </div>
  );
};

export default Notification;
