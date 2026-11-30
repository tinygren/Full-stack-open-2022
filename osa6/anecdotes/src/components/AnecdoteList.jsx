import { useAnecdotes, useAnecdoteActions, useFilter } from "../store";

const AnecdoteList = ({ onNotify }) => {
  const { vote, deleteAnecdote } = useAnecdoteActions();

  // Call the initializeAnecdotes function when the component mounts
  const anecdotes = useAnecdotes();
  const filter = useFilter(); // Destructuring the vote function from the actions object
  const sortedAnecdotes = [...anecdotes].sort((a, b) => b.votes - a.votes); // Sorting anecdotes by votes in descending order

  return (
    <div>
      {sortedAnecdotes
        .filter((anecdote) => anecdote.content.includes(filter))
        .map((anecdote) => (
          <div key={anecdote.id}>
            <div>{anecdote.content}</div>
            <div>
              has {anecdote.votes}
              <button
                style={{ marginLeft: "5px" }}
                onClick={() => {
                  vote(anecdote.id);
                  onNotify(`you voted '${anecdote.content}'`);
                }}
              >
                vote
              </button>
              {anecdote.votes === 0 && (
                <button
                  style={{ marginLeft: "5px" }}
                  onClick={() => {
                    deleteAnecdote(anecdote.id);
                    onNotify(`you deleted '${anecdote.content}'`);
                  }}
                >
                  delete
                </button>
              )}
            </div>
          </div>
        ))}
    </div>
  );
};

export default AnecdoteList;
