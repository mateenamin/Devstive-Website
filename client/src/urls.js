// Base URLs
const Base_Url = "https://digital-stationz-backend.vercel.app";
// const Base_Url = "http://localhost:5000"

//***Common Url***//
//***User Url***//

//URL to post Contact_Form Form Data
const Add_Contact_Form = `${Base_Url}/api/v1/contact/create`;

//URL to subscribe

const Add_Subscriber = `${Base_Url}/api/v1/newsletter/create`;

//***Admin Url***//
//URL to Get all count
const Get_Count = `${Base_Url}/api/v1/count/get-all-counts`;

//URL to fetch potential customers
const Get_Potential_Customer = `${Base_Url}/api/v1/potentialCustomer`;

//URL for logs api
const Get_Logs = `${Base_Url}/api/v1/logger/get-all`;






// Career

//URL to fetch all careers

const Career_URL = `${Base_Url}/api/v1/job`;

const Career_URL_By_Id = `${Base_Url}/api/v1/job/`



// Job

const Submit_Career_Form_URL =  `${Base_Url}/api/v1/career/create`









//***Auth Url***//

//URL for Authentication
const User_Login = `${Base_Url}/api/v1/auth/login`;

//URL for Forget_Password
const Forget_Password = `${Base_Url}/api/v1/auth/forgot-password`;

//URL to Reset_Password
const Reset_Password = `${Base_Url}/api/v1/auth/reset-password/`;

//***Portfolio Url***//

//URL to fetch all categories
const Get_Portfolio = `${Base_Url}/api/v1/port-folio/`;

// //Url to create category
// const Add_Category = `${Get_Category}create`;

// //URL to delete category
// const Delete_Category = `${Get_Category}delete`;

// //URL to update category
// const Update_Category = `${Get_Category}update`;

//***Services Url***//

//URL to fetch all Services
const Get_Services = `${Base_Url}/api/v1/services`;

const Get_Services_By_Category_Id = `${Base_Url}/api/v1/services/category-id/`;

const Get_Service_By_Id = `${Base_Url}/api/v1/services/`;

//URL to create service
const Create_Service = `${Base_Url}/api/v1/services/create`
//URL to delete service
const Delete_Service = `${Base_Url}/api/v1/services/delete`
//URL to update service
const Update_Service = `${Base_Url}/api/v1/services/update`






//***Category Url***//
const Get_Category = `${Base_Url}/api/v1/category`;

//URL to create category
const Create_Category = `${Base_Url}/api/v1/category/create`


//URL to delete category
const Delete_Category = `${Base_Url}/api/v1/category/delete`


//URL to update category
const Update_Category = `${Base_Url}/api/v1/category/update`

//URL to fetch all subcategories
const Get_Sub_Category = `${Base_Url}/api/v1/sub-category`;

//URL to add subcategory
const Add_Sub_Category = `${Get_Sub_Category}/create`;

//URL to update subcategory
const Update_Sub_Category = `${Get_Sub_Category}/update`;

//URL to delete subcategory
const Delete_Sub_Category = `${Get_Sub_Category}/delete`;


//***Products Url***//

//URL to fetch all products
const Get_Product = `${Base_Url}/api/v1/product`;

//URL to Get Products By Category Id
const Get_Product_By_Category_Id = `${Get_Product}/get-products-by-category-id`;

//URL to fetch all products
const Get_Related_Product = `${Get_Product}/related-products`;

//URL to create product
const Add_Product = `${Get_Product}/create`;

//URL to update product
const Update_Product = `${Get_Product}/update`;


//URL to update products status
const Update_Product_Status = `${Get_Product}/update`;

//URL to fetch all products
const Delete_Product = `${Get_Product}/delete`;

//URL to delete image of product
const Delete_Product_Image = `${Get_Product}/image`;
//URL to change image
const Update_Product_Image = `${Get_Product}/change-image`;

//***Exhibition Url***//

//URL to fetch Events
const Get_Events = `${Base_Url}/api/v1/event`;

//URL to post a event
const Add_Events = `${Get_Events}/create`;

//URL to delete a event
const Delete_Events = `${Get_Events}/delete`;

//URL to update Exhibition
const Update_Events = `${Get_Events}/update`;

//URL to update Exhibition
const Update_Events_Status = `${Get_Events}/status-change`;

//***Admin Url***//

//URl to fetch users
const Get_Users = `${Base_Url}/api/v1/admin`;

//URL to register user
const Add_Users = `${Get_Users}/register`;

//URL to update user profile
const Update_Users = `${Get_Users}/update`;

//URL to update user role
const Update_Users_Role = `${Get_Users}/update-role`;

//***Alert Url***//
//URL to fetch heading
const Get_Alert = `${Base_Url}/api/v1/alertHeader`;

//URL to update heading
const Update_Alert = `${Get_Alert}/update`;

//***Potential Url***//

//URL to get,update(pass id) and delete(pass id) permission/previlege
const Get_Previlege = `${Base_Url}/api/v1/permission`;

//URL to create permission
const Add_Previlege = `${Get_Previlege}/create`;

//***Enquiry Url***//

//URL to create enquiry
const Get_Enquiry = `${Base_Url}/api/v1/enquire`;

//URL to create enquiry
const Add_Enquiry = `${Get_Enquiry}/create`;

//URL to create enquiry
const Update_Enquiry_Status = `${Get_Enquiry}/change-status`;

//***Project Url***//
const Get_Project = `${Base_Url}/api/v1/project`;

//URL to add project
const Add_Project = `${Base_Url}/api/v1/project/create`

//URL to delete project
const Delete_Project = `${Base_Url}/api/v1/project/delete`
//URL to update project
const Update_Project = `${Base_Url}/api/v1/project/update`

//URL to delete image of project
const Delete_Project_Image = `${Get_Project}/image`;
//URL to change image of project
const Update_Project_Image = `${Get_Project}/change-image`;




//***URL for authentication***//
//
const userLogin = `${Base_Url}/api/v1/auth/login`;

//URL to get Privilege
const getPrevilege = `${Base_Url}/api/v1/permission/`



//URL to update user profile
const userUpdate = `${Base_Url}/api/v1/admin/update/`;





export {

  
  Get_Alert,
  Update_Alert,
  Get_Count,
  Get_Potential_Customer,








  Get_Category,
  Create_Category,
  Delete_Category,
  Update_Category,

  Add_Contact_Form,
  //   Add_Subscriber,

    
    // Get_Logs,






    User_Login,
  //   Reset_Password,
  //   Forget_Password,
  Get_Services,
  Get_Services_By_Category_Id,
  Get_Service_By_Id,
  Delete_Service,
  Create_Service,
  Update_Service,
  




  

  Get_Portfolio,
  //   Add_Category,
  //   Update_Category,
  //   Delete_Category,

  //   Get_Sub_Category,
  //   Add_Sub_Category,
  //   Update_Sub_Category,
  //   Delete_Sub_Category,
  Get_Product,
  //   Add_Product,
  //   Get_Product_By_Category_Id,
  //   Get_Related_Product,
  //   Update_Product,
  //   Update_Product_Status,
  //   Delete_Product,
    Delete_Product_Image,
    Update_Product_Image,
    Update_Product,

  //   Get_Events,
  //   Add_Events,
  //   Update_Events_Status,
  //   Update_Events,
  //   Delete_Events,

    Get_Users,
    userUpdate,
  //   Add_Users,
  //   Update_Users_Role,
  //   Update_Users,

  //   Get_Alert,
  //   Update_Alert,

    Get_Previlege,
  //   Add_Previlege,

  //   Get_Enquiry,
  //   Add_Enquiry,
  //   Update_Enquiry_Status,
  Get_Project,
  Add_Project,
  Delete_Project,
  Delete_Project_Image,
  Update_Project_Image,


  userLogin,












  Career_URL,
  Career_URL_By_Id,
  Submit_Career_Form_URL,


  Add_Subscriber,

  Base_Url,

  Get_Logs,

  getPrevilege,

  Update_Project
};
