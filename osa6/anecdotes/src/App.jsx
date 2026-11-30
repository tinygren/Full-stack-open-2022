import { useEffect, useRef, useState } from "react";
import AnecdoteForm from "./components/AnecdoteForm";
import AnecdoteList from "./components/AnecdoteList";
import Filter from "./components/Filter";
import Notification from "./components/Notification";
import { useAnecdoteActions } from "./store";

const App = () => {
  const { initialize } = useAnecdoteActions();
  const [notification, setNotification] = useState({ message: "", id: 0 });
  const notificationTimeout = useRef();
  const notificationId = useRef(0);

  const notify = (message) => {
    const id = notificationId.current + 1;
    notificationId.current = id;
    setNotification({ message, id });
    clearTimeout(notificationTimeout.current);
    notificationTimeout.current = setTimeout(() => {
      setNotification((current) =>
        current.id === id ? { message: "", id } : current,
      );
    }, 5000);
  };

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    return () => clearTimeout(notificationTimeout.current);
  }, []);

  const style = {
    margin: "20px",
    marginLeft: "10px",
    backgroundColor: "lightgrey",
    padding: "10px",
    borderRadius: "5px",
  };

  return (
    <div style={style} data-testid="app">
      <h2>Anecdotes</h2>

      <Notification message={notification.message} />
      <Filter />
      <AnecdoteList onNotify={notify} />
      <h2>create new</h2>
      <AnecdoteForm onNotify={notify} />
    </div>
  );
};

export default App;
