
export const handleError = (error, customErrorMsg) => {
    console.log("error", error.response);
    const errorResponse = error.response?.data;
    const errorStatusCode =  errorResponse.statusCode || error.response.status || 500;
    const errorMsg = errorResponse.message || customErrorMsg ;
    return {status: errorStatusCode, message: errorMsg}
}