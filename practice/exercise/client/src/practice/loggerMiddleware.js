const loggerMiddleware = (store) => (next) => (action) => {
  const timestamp = new Date().toLocaleString();
  console.log(`[${timestamp}] Action Dispatched:`, action.type);
  const result = next(action); // Pass action to next middleware or reducer
  return result;
};

export default loggerMiddleware;
