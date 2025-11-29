const Base_Url = "https://digital-stationz-backend.vercel.app";
// const Base_Url = "http://localhost:5000";

//URL to create permission
const createPrevilege = `${Base_Url}/api/v1/permission/create`;

//URL to get,update(pass id) and delete(pass id) permission/previlege
const getPrevilege = `${Base_Url}/api/v1/permission/`;

//URl to fetch users
const getUsers = `${Base_Url}/api/v1/admin`;

//URL to register user
const registerUser = `${Base_Url}/api/v1/admin/register`;

//URL to update user role
const updateRole = `${Base_Url}/api/v1/admin/update-role/`;

//URL to update user profile
const userUpdate = `${Base_Url}/api/v1/admin/update/`;

const productAdd = `${Base_Url}/api/v1/product/create`;

const productsUrl = `${Base_Url}/api/v1/product/`;

const productDelete = `${Base_Url}/api/v1/product/delete`;

const updateStatus = `${Base_Url}/api/v1/product/update`; 





export {
  createPrevilege,
  getPrevilege,
  getUsers,
  registerUser,
  updateRole,
  userUpdate,
  productAdd,
  productsUrl,
  productDelete,
  updateStatus
};
