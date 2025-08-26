import { createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
    name: "app",
    initialState: {
        isMenuOpen: true,
    },
    reducers: {
        addIsMenuButton: (state) => {
            state.isMenuOpen=!state.isMenuOpen
        }
    }
})
export const {addIsMenuButton}=appSlice.actions
export default appSlice.reducer