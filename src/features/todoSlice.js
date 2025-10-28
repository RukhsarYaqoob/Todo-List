import { createSlice,nanoid } from "@reduxjs/toolkit";

export const todoSlice = createSlice({
    name : 'todo',
    initialState: [],
    reducers : {
        addTodo : (state , action) => {
            if (!action.payload.trim()) {
                return
            }
            const todo = {
            id: nanoid(),
            text: action.payload,
            }
            state.push(todo)
        },
        removeTodo : (state , action) => {
         return state.filter((todo) =>todo.id !== action.payload)
        },
    }
})
export const {addTodo,removeTodo} = todoSlice.actions
export default todoSlice.reducer