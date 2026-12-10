import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createTeacher } from "../../store/slices/adminSlice";
import { toggleTeacherModel } from "../../store/slices/popupSlice";
import { X } from "lucide-react";

const AddTeacher = () => {
const dispatch = useDispatch();

const [formData, setFormData] = useState({
name: "",
email: "",
department: "",
password: "",
experties: "",
maxStudents: 1
});

const handleCreateTeacher = async (e) => {
e.preventDefault();


const teacherData = {
  ...formData,
  maxStudents: Number(formData.maxStudents),
  experties: [formData.experties]
};

const result = await dispatch(createTeacher(teacherData));

if (createTeacher.fulfilled.match(result)) {
  setFormData({
    name: "",
    email: "",
    department: "",
    password: "",
    experties: "",
    maxStudents: 1
  });

  dispatch(toggleTeacherModel());
}


};

return (
<> <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"> <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4"> <div className="flex justify-between items-center mb-4"> <h3 className="text-lg font-semibold text-slate-900">
Add Teacher </h3>


        <button onClick={() => dispatch(toggleTeacherModel())} className="text-slate-400 hover:text-slate-600">
          <X className="w-6 h-6" />
        </button>
      </div>

      <form onSubmit={handleCreateTeacher} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="input-field w-full py-1 border-0 border-b border-slate-600 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="input-field w-full py-1 border-0 border-b border-slate-600 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
          <input
            type="password"
            required
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="input-field w-full py-1 border-0 border-b border-slate-600 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
          <select
            required
            value={formData.department}
            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
            className="w-full py-1 border-0 border-b border-gray-400 focus:outline-none focus:border-blue-500"
          >
            <option value="">Select Department</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Software Engineering">Software Engineering</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Data Science">Data Science</option>
            <option value="Electrical Engineering">Electrical Engineering</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
            <option value="Civil Engineering">Civil Engineering</option>
            <option value="Business Administration">Business Administration</option>
            <option value="Economics">Economics</option>
            <option value="Psychology">Psychology</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Expertise</label>
          <select
            required
            value={formData.experties}
            onChange={(e) => setFormData({ ...formData, experties: e.target.value })}
            className="w-full py-1 border-0 border-b border-gray-400 focus:outline-none focus:border-blue-500"
          >
            <option value="">Select Area of Expertise</option>
            <option value="Artificial Intelligence">Artificial Intelligence</option>
            <option value="Machine Learning">Machine Learning</option>
            <option value="Data Science">Data Science</option>
            <option value="Cybersecurity">Cybersecurity</option>
            <option value="Cloud Computing">Cloud Computing</option>
            <option value="Software Development">Software Development</option>
            <option value="Web Development">Web Development</option>
            <option value="Mobile App Development">Mobile App Development</option>
            <option value="Database System">Database System</option>
            <option value="Computer Networks">Computer Networks</option>
            <option value="Operating Systems">Operating Systems</option>
            <option value="Human-Computer Interaction">Human-Computer Interaction</option>
            <option value="Big Data Analytics">Big Data Analytics</option>
            <option value="Blockchain Technology">Blockchain Technology</option>
            <option value="Internet of Things (IoT)">Internet of Things (IoT)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Max Students</label>
          <input
            type="number"
            required
            max={10}
            min={1}
            value={formData.maxStudents}
            onChange={(e) => setFormData({ ...formData, maxStudents: e.target.value })}
            className="input-field w-full py-1 border-0 border-b border-slate-600 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <button type="button" onClick={() => dispatch(toggleTeacherModel())} className="btn-danger">
            Cancel
          </button>

          <button type="submit" className="btn-primary">
            Add Teacher
          </button>
        </div>
      </form>
    </div>
  </div>
</>


);
};

export default AddTeacher;
