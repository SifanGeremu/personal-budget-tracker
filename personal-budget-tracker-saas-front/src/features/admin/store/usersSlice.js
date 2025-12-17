import { arrayToObject } from "@/core/lib/utils";
import { createSlice } from "@reduxjs/toolkit";

const intialState = {
    users: [],
    usersById : {}
};

const usersSlice = createSlice({
    name: "users",
    initialState: intialState,
    reducers: {
        setUsers(state, action) {
            state.users = action.payload;
            state.usersById = arrayToObject(action.payload);
        },
        clearUsers(state) {
            state.users = intialState.users;
        },
        suspendUser(state, action) {
            const userId = action.payload;
            const user = state.users[userId];
            if (user) {
                user.status = "inactive";
            }
        },
        deactivateUser(state, action) {
            const userId = action.payload;
            const user = state.users[userId];
            if (user) {
                user.status = "inactive";
            }
        },
        deleteUser(state, action) {
            const userId = action.payload;
            delete state.users[userId];
        },
    },
});

export const usersActions = usersSlice.actions;
export default usersSlice;
