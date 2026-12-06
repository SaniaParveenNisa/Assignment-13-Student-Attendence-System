export const actionLogger = store => next => action => {
  const result = next(action)
  if (import.meta.env.DEV) console.info('[Attendly action]', action.type)
  return result
}
