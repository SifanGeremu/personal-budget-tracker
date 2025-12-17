import { parse, isValid, format, parseISO } from "date-fns";

export const dateParser = (dateStr) => {
    if(!dateStr) return;
    const parsed = parse(dateStr, "MMMM dd, yyyy", new Date());
    if (isValid(parsed)) 
        return format(parsed, "yyyy-MM-dd");
    return dateStr.split("T")[0];
};

export const readableDate = (dateStr) => {
    if(!dateStr)
        return;

    const parsed = parseISO(dateStr);
    if (!isValid(parsed)) 
        return dateStr;
    return format(parsed, "MMM dd, yyyy");
};

export const getCurrentDate = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const dd = String(today.getDate()).padStart(2, "0");

    const currentDate = `${yyyy}-${mm}-${dd}`;
    return currentDate;
};

export const sortByDate = (data, dateField = "date", order = "asc") => {
    if (!Array.isArray(data)) return [];
    
    return data.sort((a, b) => {
        const dateA = new Date(a[dateField]);
        const dateB = new Date(b[dateField]);

        if (order === "asc") {
            return dateA - dateB;
        } else {
            return dateB - dateA;
        }
    });
};
