import { create } from "zustand";
import anecdoteService from "./services/anecdotes";

const getId = () => (100000 * Math.random()).toFixed(0);

const asObject = (anecdote) => ({
  content: anecdote,
  id: getId(),
  votes: 0,
});

async function updateAnecdote(id, updatedAnecdote) {
  try {
    const updated = await anecdoteService.update(id, updatedAnecdote);
    return updated;
  } catch (error) {
    console.error("Failed to update anecdote:", error);
    throw error;
  }
}
async function deleteAnecdote(id) {
  try {
    await anecdoteService.deleteAnecdote(id);
  } catch (error) {
    console.error("Failed to delete anecdote:", error);
    throw error;
  }
}

const useAnecdoteStore = create((set) => ({
  filter: "",
  anecdotes: [],
  actions: {
    vote: (id) =>
      set((state) => {
        const anecdoteToVote = state.anecdotes.find(
          (anecdote) => anecdote.id === id,
        );
        const votedAnecdote = {
          ...anecdoteToVote,
          votes: anecdoteToVote.votes + 1,
        };
        updateAnecdote(id, votedAnecdote);
        return {
          anecdotes: state.anecdotes.map((anecdote) =>
            anecdote.id === id ? votedAnecdote : anecdote,
          ),
        };
      }),
    addAnecdote: async (content) => {
      const newAnecdote = asObject(content);
      const createdAnecdote = await anecdoteService.createNew(newAnecdote);
      set((state) => ({
        anecdotes: [...state.anecdotes, createdAnecdote],
      }));
    },
    deleteAnecdote: async (id) => {
      await deleteAnecdote(id);
      set((state) => ({
        anecdotes: state.anecdotes.filter((anecdote) => anecdote.id !== id),
      }));
    },

    setFilter: (filterValue) =>
      set(() => {
        return {
          filter: filterValue,
        };
      }),
    initialize: async () => {
      try {
        const anecdotes = await anecdoteService.getAll();
        set({ anecdotes });
      } catch (error) {
        console.error("Failed to fetch anecdotes:", error);
      }
    },
  },
}));

export const useAnecdotes = () => useAnecdoteStore((state) => state.anecdotes);
export const useAnecdoteActions = () =>
  useAnecdoteStore((state) => state.actions);
export const useFilter = () => useAnecdoteStore((state) => state.filter);
