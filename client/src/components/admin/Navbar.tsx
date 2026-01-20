
import { Outlet } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import React, { useState, useRef, useEffect, useCallback } from "react";
import { 
  User, 
  LogOut, 
  X, 
  Eye, 
  EyeOff,
  Grid, 
  Menu,
  FileText
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { logout, updateUserProfile } from "@/redux/slices/User";
import toast from "react-hot-toast";
import {
  useLogoutMutation,
  useUpdateProfileMutation,
} from "@/redux/api/Auth.api";
import { useNavigate, useLocation } from "react-router-dom";
import type { RootState } from "@/redux/store";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

const MergedLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<{ type: "main"; index: number } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>({});
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    current_password: "",
    new_password: "",
  });

  const dropdownRef = useRef<HTMLDivElement>(null);
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector((state: RootState) => state.user.user);

  const [logoutUser, { isLoading: isLoggingOut }] = useLogoutMutation();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();

  // Admin navigation items
  const adminNavItems: NavItem[] = [
    { icon: <Grid className="w-5 h-5" />, name: "Dashboard", path: "/dashboard" },
    { icon: <FileText className="w-5 h-5" />, name: "Documents", path: "/documents" }
  ];

  const isActive = useCallback(
    (path: string): boolean => {
      const currentPath = location.pathname;
      if (currentPath === path) return true;
      const pathKeyword = path.split("/").filter(Boolean)[0];
      const currentKeyword = currentPath.split("/").filter(Boolean)[0];
      return !!(pathKeyword && currentKeyword && pathKeyword === currentKeyword);
    },
    [location.pathname]
  );

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sync form when modal opens
  useEffect(() => {
    if (isProfileModalOpen && user) {
      setFormData({
        username: user.username,
        email: user.email,
        current_password: "",
        new_password: "",
      });
      setConfirmPassword("");
      setShowCurrentPassword(false);
      setShowNewPassword(false);
    }
  }, [isProfileModalOpen, user]);

  useEffect(() => {
    if (openSubmenu !== null) {
      const key = `main-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap();
    } catch (_) {
      // ignore API failure
    } finally {
      dispatch(logout());
      navigate("/login");
    }
  };

  const handleProfileUpdate = async () => {
    try {
      // Frontend Validation
      if (!formData.username.trim()) {
        toast.error("Username is required");
        return;
      }

      // Password change validation
      if (formData.new_password || formData.current_password || confirmPassword) {
        if (formData.new_password) {
          if (!formData.current_password) {
            toast.error("Current password is required to set a new password");
            return;
          }

          if (formData.new_password.length < 8) {
            toast.error("New password must be at least 8 characters long");
            return;
          }

          if (!confirmPassword) {
            toast.error("Please confirm your new password");
            return;
          }

          if (formData.new_password !== confirmPassword) {
            toast.error("New password and confirmation do not match");
            return;
          }

          if (formData.new_password === formData.current_password) {
            toast.error("New password must be different from current password");
            return;
          }
        } else if (formData.current_password || confirmPassword) {
          toast.error("Please enter a new password");
          return;
        }
      }

      const payload: any = {
        username: formData.username,
        email: formData.email,
      };

      if (formData.new_password) {
        payload.current_password = formData.current_password;
        payload.new_password = formData.new_password;
      }

      const response = await updateProfile(payload).unwrap();

      // Update Redux state with the new user data
      dispatch(updateUserProfile({
        username: response.user.username,
        email: response.user.email,
      }));

      
      setIsProfileModalOpen(false);
      
      // Reset password fields
      setFormData(prev => ({
        ...prev,
        current_password: "",
        new_password: "",
      }));
      setConfirmPassword("");
      
    } catch (err: any) {
      const errorMessage = err?.data?.detail || "Failed to update profile";
      toast.error(errorMessage);
    }
  };

  const getUserInitials = () => {
    if (!user?.username) return "U";
    return user.username
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleSubmenuToggle = (index: number) => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (prevOpenSubmenu && prevOpenSubmenu.index === index) {
        return null;
      }
      return { type: "main", index };
    });
  };

  const getMenuItemClass = (isActiveItem: boolean) => {
    return [
      "flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer",
      !isActiveItem && "hover:bg-gray-100",
      !isActiveItem && "hover:text-gray-900",
      "transition-all duration-200",
      isActiveItem ? "bg-primary text-white" : "text-gray-700",
    ]
      .filter(Boolean)
      .join(" ");
  };

  const renderMenuItems = (items: NavItem[]) => (
    <div className="space-y-1">
      {items.map((nav, index) => {
        const active = nav.path ? isActive(nav.path) : false;
        return (
          <div key={index}>
            {nav.subItems ? (
              <>
                <button
                  onClick={() => handleSubmenuToggle(index)}
                  className={getMenuItemClass(openSubmenu?.index === index)}
                >
                  <span className={active ? "text-white" : "text-gray-600"}>
                    {nav.icon}
                  </span>
                  {(isSidebarOpen || isHovered || isMobileSidebarOpen) && (
                    <>
                      <span className="flex-1 text-left text-sm font-medium">{nav.name}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openSubmenu?.index === index ? "rotate-180" : ""
                        }`}
                      />
                    </>
                  )}
                </button>
                {(isSidebarOpen || isHovered || isMobileSidebarOpen) && (
                  <div
                    ref={(el) => {
                      subMenuRefs.current[`main-${index}`] = el;
                    }}
                    className="overflow-hidden transition-all duration-300 ml-4"
                    style={{
                      height: openSubmenu?.index === index ? `${subMenuHeight[`main-${index}`]}px` : "0px",
                    }}
                  >
                    <div className="space-y-1 mt-1">
                      {nav.subItems.map((subItem, subIndex) => {
                        const subItemActive = isActive(subItem.path);
                        return (
                          <div
                            key={subIndex}
                            onClick={() => {
                              navigate(subItem.path);
                              setIsMobileSidebarOpen(false);
                            }}
                            className={getMenuItemClass(subItemActive)}
                          >
                            <span className="text-sm">{subItem.name}</span>
                            {subItem.new && (
                              <span className="px-1.5 py-0.5 text-xs font-medium bg-green-100 text-green-700 rounded">
                                new
                              </span>
                            )}
                            {subItem.pro && (
                              <span className="px-1.5 py-0.5 text-xs font-medium bg-amber-100 text-amber-700 rounded">
                                pro
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            ) : (
              nav.path && (
                <div 
                  onClick={() => {
                    navigate(nav.path!);
                    setIsMobileSidebarOpen(false);
                  }} 
                  className={getMenuItemClass(active)}
                >
                  <span className={active ? "text-white" : "text-gray-600"}>
                    {nav.icon}
                  </span>
                  {(isSidebarOpen || isHovered || isMobileSidebarOpen) && (
                    <span className="text-sm font-medium">{nav.name}</span>
                  )}
                </div>
              )
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 h-screen z-40
          bg-white border-r border-gray-200
          transition-all duration-300 ease-in-out
          ${isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          ${isSidebarOpen || isHovered ? "w-64" : "w-20"}
        `}
        onMouseEnter={() => !isSidebarOpen && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 p-4 border-b border-gray-200">
            <div className="bg-primary w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-lg">D</span>
            </div>
            {(isSidebarOpen || isHovered || isMobileSidebarOpen) && (
              <span className="text-primary font-bold text-lg whitespace-nowrap">
                Doctrace
              </span>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-6">
            <div>
              {(isSidebarOpen || isHovered || isMobileSidebarOpen) ? (
                <h3 className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3 px-3">
                  Menu
                </h3>
              ) : (
                <div className="flex justify-center mb-3">
                  <Menu className="w-5 h-5 text-gray-500" />
                </div>
              )}
              {renderMenuItems(adminNavItems)}
            </div>
          </nav>

          {/* Toggle Button (Desktop Only) */}
          <div className="hidden lg:block p-4 border-t border-gray-200">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className={`w-full ${getMenuItemClass(false)} justify-center`}
            >
              <ChevronDown className={`w-5 h-5 transition-transform ${isSidebarOpen ? "-rotate-90" : "rotate-90"}`} />
              {(isSidebarOpen || isHovered) && <span className="text-sm font-medium">Collapse</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isMobileSidebarOpen && (
        <div
          onClick={() => setIsMobileSidebarOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <nav className="bg-white shadow-md border-b border-gray-200 z-20">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between lg:justify-end items-center h-16">
              {/* Left side - Mobile menu button */}
              <button
                onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                <Menu className="w-6 h-6" />
              </button>

              {/* Right side - Profile */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100"
                >
                  <div className="w-9 h-9 bg-primary rounded-full text-white flex items-center justify-center font-semibold">
                    {getUserInitials()}
                  </div>
                  <span className="hidden sm:block font-medium capitalize">
                    {user?.username}
                  </span>
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border z-50">
                    <div className="px-4 py-3 border-b">
                      <p className="text-sm text-gray-500">Signed in as</p>
                      <p className="font-semibold truncate">{user?.username}</p>
                    </div>

                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        setIsProfileModalOpen(true);
                      }}
                      className="w-full px-4 py-2 flex gap-3 hover:bg-indigo-50 text-left"
                    >
                      <User className="w-4 h-4" />
                      Profile
                    </button>

                    <button
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="w-full px-4 py-2 flex gap-3 text-red-600 hover:bg-red-50 text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      {isLoggingOut ? "Logging out..." : "Logout"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Profile Modal - Enhanced */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 scrollbar-hide bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white">
              <h2 className="text-xl font-bold">Update Profile</h2>
              <button 
                onClick={() => setIsProfileModalOpen(false)}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Email - Disabled */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  value={formData.email}
                  disabled
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed"
                />
                <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username <span className="text-red-500">*</span>
                </label>
                <input
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  placeholder="Username"
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>

              {/* Divider */}
              <div className="border-t pt-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                  Change Password (Optional)
                </h3>
              </div>

              {/* Current Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Current Password
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    placeholder="Enter current password"
                    value={formData.current_password}
                    onChange={(e) => setFormData({ ...formData, current_password: e.target.value })}
                    className="w-full border border-gray-300 px-4 py-2 rounded-lg pr-10 focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    value={formData.new_password}
                    onChange={(e) => setFormData({ ...formData, new_password: e.target.value })}
                    className="w-full border border-gray-300 px-4 py-2 rounded-lg pr-10 focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {formData.new_password && formData.new_password.length < 8 && (
                  <p className="text-xs text-amber-600 mt-1">
                    Password must be at least 8 characters
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`w-full border px-4 py-2 rounded-lg pr-10 focus:ring-2 focus:border-primary ${
                      confirmPassword && formData.new_password !== confirmPassword
                        ? 'border-red-300 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-primary'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {confirmPassword && formData.new_password !== confirmPassword && (
                  <p className="text-xs text-red-600 mt-1">
                    Passwords do not match
                  </p>
                )}
                {confirmPassword && formData.new_password === confirmPassword && formData.new_password && (
                  <p className="text-xs text-green-600 mt-1">
                    Passwords match ✓
                  </p>
                )}
              </div>
            </div>

            <div className="p-6 bg-gray-50 space-y-2 border-t">
              <button
                onClick={handleProfileUpdate}
                disabled={isUpdating}
                className="w-full bg-primary text-white py-2.5 rounded-lg hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed font-medium transition-colors"
              >
                {isUpdating ? "Updating..." : "Save Changes"}
              </button>

              <button
                onClick={() => setIsProfileModalOpen(false)}
                disabled={isUpdating}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MergedLayout;