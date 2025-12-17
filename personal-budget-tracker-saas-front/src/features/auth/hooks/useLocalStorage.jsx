import React from "react";

const useLocalStorage = () => {
    const getItem = (name) => {
        return localStorage.getItem(name);
    };
    const setItem = (name, value) => {
        return localStorage.setItem(name, value);
    };

    const removeItem = (name) => {
        return localStorage.removeItem(name);
    };

    const clearStorage = () => {
        return localStorage.clear();
    };

    return {
        getItem,
        setItem,
        removeItem,
        clearStorage,
    };
};

export default useLocalStorage;
