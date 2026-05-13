/**
 * 
 * @param { import('express-validator').ValidationError[]} errors 
 * @returns 
 */
export function formatValidationErrors(errors) {
  // console.log(errors?.filter((item: FieldValidationError) => item.path == "Name"));
  const arrMsg = [];
  errors?.forEach((item) => {
    const { msg } = item;
    const path = (item).path;
    const value = (item).value;
    const location = (item).location;
    arrMsg.push(`${path} return error of: ${msg}`);
  });
  return arrMsg;
}
