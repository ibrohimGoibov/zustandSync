import { create } from 'zustand'
export const useBearStore = create((set) => ({
  bears: 0,
   data : [
    { name: 'Ali', age: 20, status: true, id: 1 },
    { name: 'Alijon', age: 25, status: false, id: 2 },
    { name: 'Nasim', age: 20, status: false, id: 3 },
  ],
  deleteTodo: (id) =>
    set((state) => ({
      data: state.data.filter((e) => e.id !== id),
    })),
  addTodo: (todo) =>
    set((state) => ({
      data: [...state.data, todo], 
    })),
  editTodo: (id, updatedTodo) =>
    set((state) => ({
      data: state.data.map((item) =>
        item.id === id ? { ...item, ...updatedTodo } : item
      ),
    })),
}))