export const baseurl = "https://softwicks-backend.vercel.app/"



// Contact Us APIs
export const Contact = {
  getcontacturl: `${baseurl}api/queries`,
  createcontacturl: `${baseurl}api/queries/create`,
  updatecontacturl: `${baseurl}api/queries/update`,
  deletecontacturl: `${baseurl}api/queries/delete`,
}

// Service APIs
export const Services= {
  getServicesUrl: `${baseurl}api/services`,
  createServicesUrl: `${baseurl}api/services/create`,
  updateServicesUrl: `${baseurl}api/services/update`,
  deleteServicesUrl: `${baseurl}api/services/delete`,
}


// Project APIs
export const Project= {
  getProjectUrl: `${baseurl}api/project`,
  createProjectUrl: `${baseurl}api/project/create`,
  updateProjectUrl: `${baseurl}api/project/update`,
  deleteProjectUrl: `${baseurl}api/project/delete`,
}