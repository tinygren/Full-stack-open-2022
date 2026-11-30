import { useAnecdoteActions } from "../store";

const AnecdoteForm = ({ onNotify }) => {
  const { addAnecdote } = useAnecdoteActions(); // Destructuring the addAnecdote function from the actions object
  const add = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const input = form.elements.namedItem("anecdote");
    const content = input.value;

    await addAnecdote(content);
    onNotify(`added '${content}'`);
    input.value = "";
  };

  return (
    <div>
      <form onSubmit={add}>
        <div>
          <input name="anecdote" data-testid="new" />
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  );
};

export default AnecdoteForm;
