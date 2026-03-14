import {createSlice} from '@reduxjs/toolkit';

interface LangState {
    lang: "en" | "ar";
}

const initialState: LangState = {
    lang: "en",
};

const lang = createSlice({
    name: 'lang',
    initialState,
    reducers: {
        toggleLang: (state) => {
            state.lang = state.lang === "en" ? "ar" : "en";
        },
    },
});

export const {toggleLang} = lang.actions;
export default lang.reducer;
