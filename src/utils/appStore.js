
import {configureStore} from "@reduxjs/toolkit"
import React from 'react'
import appSliceReducer from "./appSlice"
const appStore = configureStore({
  
  reducer: {
    app:appSliceReducer
  },
});

export default appStore