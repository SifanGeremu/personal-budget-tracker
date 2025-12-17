import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const generateQueryParam = (params) => {
    let query = "?";
    for (const param in params) {
        if (params[param]) {
            query += (query === "?" ? "" : "&") + `${param}=${encodeURIComponent(params[param])}`;
        }
    }

    return query === "?" ? "" : query;
};

export const arrayToObject = (arr, key = "id") => {
    return arr.reduce((acc, item) => {
        acc[item[key]] = item;
        return acc;
    }, {});
};

export const objectToArray = (obj) => Object.values(obj);

export const arrayOfObjectsField = (arr, field, func = (item) => item) => {
    return arr.map((obj) => func(obj[field]));
};

import _ from "lodash";

/**
 * Find an object in an array that matches the search criteria
 * @param {Array} array - Array of objects
 * @param {Object} searchObj - Object to match, e.g., { id: 2 }
 * @param {string} fieldName - Optional, field to return instead of full object
 * @returns {Object|any|undefined}
 */
export const findInArray = (array, searchObj, fieldName = "") => {
    if (!array) return;

    const found = array.find((item) => {
        return Object.entries(searchObj).every(([key, value]) => {
            return item[key] == value;
        });
    });

    if (!fieldName) return found;
    return found ? found[fieldName] : undefined;
};
