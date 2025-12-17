export const formatError = (error) => {
    if (!error) return null;

    const data = error?.data;

    return {
        status: error.originalStatus ?? "UNKNOWN",
        message: data ? data.error || data?.message || JSON.stringify(data.errors) : null,
        details: data?.details || null,
    };
};
