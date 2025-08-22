"use client";

import {
  FiLogOut,
  FiSearch,
  FiUser,
  FiX,
  FiChevronUp,
  FiChevronDown,
  FiUsers,
  FiStar,
  FiCheckCircle,
  FiTarget,
} from "react-icons/fi";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logout } from "../../store/slices/authSlice";
import {
  clearSearch,
  setSearchQuery,
  setViewMode,
  setSelectedSeverity,
  setSelectedStatus,
  setSelectedAssignedTo,
  setSelectedPentest,
  setSelectedTarget,
  setSortBy,
} from "../../store/slices/uiSlice";

export default function Header() {
  const dispatch = useAppDispatch();
  const {
    searchQuery,
    viewMode,
    selectedSeverity,
    selectedStatus,
    selectedAssignedTo,
    selectedPentest,
    selectedTarget,
    sortBy,
  } = useAppSelector((state) => state.ui);
  const { user } = useAppSelector((state) => state.auth);

  // Local state for dropdowns
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const handleViewModeChange = (mode: "board" | "list") => {
    dispatch(setViewMode(mode));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const toggleDropdown = (dropdownName: string) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  const closeAllDropdowns = () => {
    setOpenDropdown(null);
  };

  // Filter options
  const severityOptions = ["Critical", "High", "Medium", "Low"];
  const statusOptions = ["Draft", "Unsolved", "Under Review", "Solved", "Need"];
  const assignedToOptions = [
    "John Doe",
    "Jane Smith",
    "Bob Johnson",
    "Alice Brown",
  ];
  const pentestOptions = [
    "Web App",
    "Mobile App",
    "API",
    "Network",
    "Social Engineering",
  ];
  const targetOptions = ["Production", "Staging", "Development", "Testing"];
  const sortOptions = [
    "Date Created",
    "Severity",
    "Status",
    "Assigned To",
    "Score",
  ];

  const handleFilterChange = (filterType: string, value: string) => {
    switch (filterType) {
      case "severity":
        dispatch(
          setSelectedSeverity(
            selectedSeverity.includes(value)
              ? selectedSeverity.filter((s) => s !== value)
              : [...selectedSeverity, value]
          )
        );
        break;
      case "status":
        dispatch(
          setSelectedStatus(
            selectedStatus.includes(value)
              ? selectedStatus.filter((s) => s !== value)
              : [...selectedStatus, value]
          )
        );
        break;
      case "assignedTo":
        dispatch(
          setSelectedAssignedTo(
            selectedAssignedTo.includes(value)
              ? selectedAssignedTo.filter((s) => s !== value)
              : [...selectedAssignedTo, value]
          )
        );
        break;
      case "pentest":
        dispatch(
          setSelectedPentest(
            selectedPentest.includes(value)
              ? selectedPentest.filter((s) => s !== value)
              : [...selectedPentest, value]
          )
        );
        break;
      case "target":
        dispatch(
          setSelectedTarget(
            selectedTarget.includes(value)
              ? selectedTarget.filter((s) => s !== value)
              : [...selectedTarget, value]
          )
        );
        break;
      case "sortBy":
        dispatch(setSortBy(value));
        break;
    }
  };

  const clearAllFilters = () => {
    dispatch(setSelectedSeverity([]));
    dispatch(setSelectedStatus([]));
    dispatch(setSelectedAssignedTo([]));
    dispatch(setSelectedPentest([]));
    dispatch(setSelectedTarget([]));
    dispatch(setSortBy(""));
  };

  const hasActiveFilters =
    selectedSeverity.length > 0 ||
    selectedStatus.length > 0 ||
    selectedAssignedTo.length > 0 ||
    selectedPentest.length > 0 ||
    selectedTarget.length > 0 ||
    sortBy;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        {/* Main Header Row */}
        <div className="flex items-center justify-between mb-6">
          {/* Left side - Title */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-gray-900">
              Vulnerabilities
            </h1>
          </div>

          {/* Right side - View Mode Toggle */}
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => handleViewModeChange("board")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                viewMode === "board"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              Board
            </button>
            <button
              onClick={() => handleViewModeChange("list")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                viewMode === "list"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              List
            </button>
          </div>
        </div>

        {/* Search and Filters Row */}
        <div className="flex items-center justify-between">
          {/* Left side - Search Bar */}
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FiSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by issue name..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => dispatch(clearSearch())}
                className="absolute inset-y-0 right-0 pr-4 flex items-center"
              >
                <FiX className="h-4 w-4 text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>

          {/* Right side - Filter Buttons */}
          <div className="flex items-center space-x-3 ml-6">
            {/* Sort By */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown("sortBy")}
                className={`flex items-center space-x-2 px-4 py-2 bg-white border rounded-full text-sm font-medium transition-all duration-200 ${
                  sortBy
                    ? "border-blue-500 text-blue-700 bg-blue-50"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                }`}
              >
                <FiChevronUp className="h-4 w-4" />
                <span>{sortBy || "Sort By"}</span>
                {openDropdown === "sortBy" ? (
                  <FiChevronDown className="h-4 w-4" />
                ) : (
                  <FiChevronUp className="h-4 w-4" />
                )}
              </button>

              {openDropdown === "sortBy" && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="py-2">
                    {sortOptions.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleFilterChange("sortBy", option)}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                          sortBy === option
                            ? "text-blue-600 bg-blue-50"
                            : "text-gray-700"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Assigned To */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown("assignedTo")}
                className={`flex items-center space-x-2 px-4 py-2 bg-white border rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedAssignedTo.length > 0
                    ? "border-blue-500 text-blue-700 bg-blue-50"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                }`}
              >
                <FiUsers className="h-4 w-4" />
                <span>
                  Assigned To{" "}
                  {selectedAssignedTo.length > 0 &&
                    `(${selectedAssignedTo.length})`}
                </span>
                {openDropdown === "assignedTo" ? (
                  <FiChevronDown className="h-4 w-4" />
                ) : (
                  <FiChevronUp className="h-4 w-4" />
                )}
              </button>

              {openDropdown === "assignedTo" && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="py-2">
                    {assignedToOptions.map((option) => (
                      <label
                        key={option}
                        className="flex items-center px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedAssignedTo.includes(option)}
                          onChange={() =>
                            handleFilterChange("assignedTo", option)
                          }
                          className="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Severity */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown("severity")}
                className={`flex items-center space-x-2 px-4 py-2 bg-white border rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedSeverity.length > 0
                    ? "border-blue-500 text-blue-700 bg-blue-50"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                }`}
              >
                <FiStar className="h-4 w-4" />
                <span>
                  Severity{" "}
                  {selectedSeverity.length > 0 &&
                    `(${selectedSeverity.length})`}
                </span>
                {openDropdown === "severity" ? (
                  <FiChevronDown className="h-4 w-4" />
                ) : (
                  <FiChevronUp className="h-4 w-4" />
                )}
              </button>

              {openDropdown === "severity" && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="py-2">
                    {severityOptions.map((option) => (
                      <label
                        key={option}
                        className="flex items-center px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedSeverity.includes(option)}
                          onChange={() =>
                            handleFilterChange("severity", option)
                          }
                          className="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Status */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown("status")}
                className={`flex items-center space-x-2 px-4 py-2 bg-white border rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedStatus.length > 0
                    ? "border-blue-500 text-blue-700 bg-blue-50"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                }`}
              >
                <FiCheckCircle className="h-4 w-4" />
                <span>
                  Status{" "}
                  {selectedStatus.length > 0 && `(${selectedStatus.length})`}
                </span>
                {openDropdown === "status" ? (
                  <FiChevronDown className="h-4 w-4" />
                ) : (
                  <FiChevronUp className="h-4 w-4" />
                )}
              </button>

              {openDropdown === "status" && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="py-2">
                    {statusOptions.map((option) => (
                      <label
                        key={option}
                        className="flex items-center px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedStatus.includes(option)}
                          onChange={() => handleFilterChange("status", option)}
                          className="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Pentest */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown("pentest")}
                className={`flex items-center space-x-2 px-4 py-2 bg-white border rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedPentest.length > 0
                    ? "border-blue-500 text-blue-700 bg-blue-50"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                }`}
              >
                <FiTarget className="h-4 w-4" />
                <span>
                  Pentest{" "}
                  {selectedPentest.length > 0 && `(${selectedPentest.length})`}
                </span>
                {openDropdown === "pentest" ? (
                  <FiChevronDown className="h-4 w-4" />
                ) : (
                  <FiChevronUp className="h-4 w-4" />
                )}
              </button>

              {openDropdown === "pentest" && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="py-2">
                    {pentestOptions.map((option) => (
                      <label
                        key={option}
                        className="flex items-center px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedPentest.includes(option)}
                          onChange={() => handleFilterChange("pentest", option)}
                          className="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Target */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown("target")}
                className={`flex items-center space-x-2 px-4 py-2 bg-white border rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedTarget.length > 0
                    ? "border-blue-500 text-blue-700 bg-blue-50"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                }`}
              >
                <FiTarget className="h-4 w-4" />
                <span>
                  Target{" "}
                  {selectedTarget.length > 0 && `(${selectedTarget.length})`}
                </span>
                {openDropdown === "target" ? (
                  <FiChevronDown className="h-4 w-4" />
                ) : (
                  <FiChevronUp className="h-4 w-4" />
                )}
              </button>

              {openDropdown === "target" && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="py-2">
                    {targetOptions.map((option) => (
                      <label
                        key={option}
                        className="flex items-center px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedTarget.includes(option)}
                          onChange={() => handleFilterChange("target", option)}
                          className="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Clear Filters Button */}
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="px-3 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-full transition-colors"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* User Menu - Bottom Right */}
        <div className="flex items-center justify-end mt-4">
          <div className="flex items-center space-x-3">
            {/* Debug Info */}
            <div className="text-xs text-gray-500 bg-gray-100 px-3 py-2 rounded">
              <div>Severity: {selectedSeverity.join(", ") || "None"}</div>
              <div>Status: {selectedStatus.join(", ") || "None"}</div>
              <div>Assigned: {selectedAssignedTo.join(", ") || "None"}</div>
            </div>

            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
                <FiUser className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">
                {user?.name}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <FiLogOut className="h-4 w-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Click outside to close dropdowns */}
      {openDropdown && (
        <div className="fixed inset-0 z-40" onClick={closeAllDropdowns} />
      )}
    </header>
  );
}
