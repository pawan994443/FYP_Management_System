
import React from "react";
import {
  FaFolder,
  FaCheckCircle,
  FaClock,
  FaBell,
  FaArrowRight,
  FaCalendarAlt,
  FaUserTie,
  FaFileAlt,
} from "react-icons/fa";

const StudentDashboard = () => {

  const student = {
    name: "Pawan Kumar",
    department: "Computer Science Engineering",
  };

  const stats = [
    {
      title: "Total Projects",
      value: "01",
      icon: <FaFolder />,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Completed Tasks",
      value: "12",
      icon: <FaCheckCircle />,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Pending Tasks",
      value: "05",
      icon: <FaClock />,
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Notifications",
      value: "03",
      icon: <FaBell />,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  const notifications = [
    {
      title: "Project Proposal Approved",
      message: "Your project proposal has been approved.",
      time: "Today",
    },
    {
      title: "Supervisor Feedback",
      message: "Your supervisor has added new feedback.",
      time: "Yesterday",
    },
    {
      title: "Project Reminder",
      message: "Complete your project documentation.",
      time: "2 days ago",
    },
  ];

  return (
    <div className="w-full min-h-full bg-[#f8fafc] p-5 md:p-8">

      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-7">

        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Welcome Back, {student.name} 👋
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Here's what's happening with your final year project.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
          <p className="text-xs text-gray-500">
            Department
          </p>
          <p className="text-sm font-semibold text-gray-700 mt-1">
            {student.department}
          </p>
        </div>

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-7">

        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">

              <div>
                <p className="text-sm text-gray-500">
                  {item.title}
                </p>

                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  {item.value}
                </h2>
              </div>

              <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl ${item.color}`}>
                {item.icon}
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Main Dashboard */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-7">

        {/* Project Overview */}
        <div className="xl:col-span-2 bg-white border border-gray-200 rounded-xl p-6">

          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                My Project
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Project overview and progress
              </p>
            </div>

            <span className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full font-medium">
              In Progress
            </span>
          </div>

          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-xl">
              <FaFileAlt />
            </div>

            <div>
              <h3 className="font-semibold text-gray-800">
                FYP Management System
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Final Year Project
              </p>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-7">

            <div className="flex justify-between mb-2">
              <p className="text-sm font-medium text-gray-600">
                Overall Progress
              </p>

              <p className="text-sm font-bold text-blue-600">
                65%
              </p>
            </div>

            <div className="w-full h-2.5 bg-gray-100 rounded-full">
              <div
                className="h-2.5 bg-blue-600 rounded-full"
                style={{ width: "65%" }}
              />
            </div>

          </div>

          {/* Project Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <FaUserTie className="text-blue-600" />
                Supervisor
              </div>

              <p className="font-semibold text-gray-800 mt-2">
                Dr. Rahul Sharma
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <FaCalendarAlt className="text-blue-600" />
                Submission Deadline
              </div>

              <p className="font-semibold text-gray-800 mt-2">
                25 December 2026
              </p>
            </div>

          </div>

        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">

          <h2 className="text-lg font-bold text-gray-800">
            Upcoming Deadlines
          </h2>

          <p className="text-sm text-gray-500 mt-1 mb-6">
            Important project dates
          </p>

          <div className="space-y-6">

            {[
              {
                title: "Project Documentation",
                date: "15 December 2026",
                color: "bg-blue-500",
              },
              {
                title: "Project Presentation",
                date: "20 December 2026",
                color: "bg-orange-500",
              },
              {
                title: "Final Submission",
                date: "25 December 2026",
                color: "bg-green-500",
              },
            ].map((item, index) => (

              <div key={index} className="flex gap-3">

                <div className={`w-1 rounded-full ${item.color}`} />

                <div>
                  <h3 className="text-sm font-semibold text-gray-800">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    {item.date}
                  </p>
                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* Recent Notifications */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">

        <div className="flex justify-between items-center mb-5">

          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Recent Notifications
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Latest updates about your project
            </p>
          </div>

          <button className="text-sm text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-2">
            View All <FaArrowRight />
          </button>

        </div>

        <div className="divide-y divide-gray-100">

          {notifications.map((item, index) => (

            <div
              key={index}
              className="flex justify-between items-center gap-3 py-4"
            >

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                  <FaBell />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-800">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    {item.message}
                  </p>
                </div>

              </div>

              <span className="text-xs text-gray-400 whitespace-nowrap">
                {item.time}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default StudentDashboard;











// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";

// const StudentDashboard = () => {
//   return <></>;
// };

// export default StudentDashboard;
