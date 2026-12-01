const loggerMiddleWare = (store) => (next) => (action) => {
  console.log("Action:", action.type, action);
  return next(action);
};

export default loggerMiddleWare;