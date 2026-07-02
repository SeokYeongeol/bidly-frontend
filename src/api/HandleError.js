export const getErrorMessage = (error) => {
    const data = error.response?.data;

    if (data?.fieldErrors) {
        return Object.values(data.fieldErrors)[0];
    }
    return data?.message || '오류가 발생했습니다.';
};