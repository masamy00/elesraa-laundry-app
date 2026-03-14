import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import userReducer from './slices/User';
import langReducer from './slices/Lang';
import locationReducer from './slices/Location';
import {
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist';
import { address } from "@/services/address";
import { products } from "@/services/category";
import { authApi } from "@/services/auth";
import { requestApi } from "@/services/request";
import { serviceApi } from "@/services/service";

// Combine reducers
const rootReducer = combineReducers({
    user: userReducer,
    lang: langReducer,
    location: locationReducer,
    [address.reducerPath]: address.reducer,
    [products.reducerPath]: products.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [requestApi.reducerPath]: requestApi.reducer,
    [serviceApi.reducerPath]: serviceApi.reducer,
});

// Persist config
const persistConfig = {
    key: 'store',
    storage: AsyncStorage,
    whitelist: ['user', 'lang'],
    blacklist: [address.reducerPath, products.reducerPath, authApi.reducerPath, requestApi.reducerPath, serviceApi.reducerPath],
};

// Wrap combined reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }).concat(address.middleware)
            .concat(products.middleware)
            .concat(authApi.middleware)
            .concat(requestApi.middleware)
            .concat(serviceApi.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
