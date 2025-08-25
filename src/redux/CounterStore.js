import {configureStore} from '@reduxjs/toolkit'
import counterReducer from './CounterSlice'
const counterStore = configureStore({
    reducer:{
        counter:counterReducer
        
    }
})

export default counterStore