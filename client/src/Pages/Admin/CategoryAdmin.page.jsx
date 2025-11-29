import CategoryTable from "../../Components/Admin/Category/Category.components";
import AddMenu from "../../Components/Common/Admin/AddMenu.component";
import AddCategoryModal from "../../Modals/Admin/Category/AddCategory.Modal";
import { Get_Category_Api } from "../../Api/User/Category/Category.Api";
import { deleteCategory } from "../../Api/Admin/Category/Categories.Api";
import { useState, useEffect } from "react";
import Loader from "../../Components/Common/Loader.common";
import { toast } from "react-toastify";
import { fetchUserPermissions } from "../../Redux/reducers/User_Role_Slice";
import { useDispatch, useSelector } from "react-redux";

const CategoryAdmin = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const DS_Token = localStorage.getItem("DS_Token");
  const dispatch = useDispatch();
    const { permissions, isLoading, error } = useSelector(
      (state) => state.userPermissions
    );

    console.log(permissions);

  const getCategories = async () => {
    setLoading(true);
    try {
      const fetchedCategories = await Get_Category_Api();
      setCategories(fetchedCategories.data);
      console.log("Fetched categories are",fetchedCategories.data);
    } catch (error) {
      toast.error("Failed to fetch categories");
    }
    setLoading(false);
  };
  useEffect(() => {
    getCategories();
  }, []);

  useEffect(() => {
    dispatch(fetchUserPermissions());
  }, [dispatch]);

    const handleDeleteCategory = async (categoryId) => {
      setIsDeleting(true);
      try {
        await deleteCategory(categoryId, DS_Token); // Call the API
        setCategories((prevCategories) =>
          prevCategories.filter((category) => category._id !== categoryId)
        );
        toast.success("Category deleted successfully");
      } catch (error) {
        toast.error(error.message || "Failed to delete category");
      } finally {
        setIsDeleting(false);
      }
    };

    if (loading || isLoading) {
      return <Loader />;
    }
  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <AddMenu
        Title={"Category"}
        description={
          "Start by stocking your store with products your customers will love"
        }
        buttontext={"Add Category"}
        ModelUrl={AddCategoryModal}
        fetchApi={getCategories}
        resource="category"
      />
      {/* Pass categories and onDeleteCategory as props */}
      <CategoryTable
        categories={categories}
        onDeleteCategory={handleDeleteCategory}
        onDelete={isDeleting}
        fetchCategories={getCategories}
        permissions={permissions}
      />
    </>
  );
};

export default CategoryAdmin;
