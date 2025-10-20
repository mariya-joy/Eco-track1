const asyncHandler = fn => (req, res, next) => {
   Promise.resolve(fn(req, res, next)).catch(next);
}

export default asyncHandler;

// A middleware to catch errors in async routes so you don’t have to write try/catch everywhere.