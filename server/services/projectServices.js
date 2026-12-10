import ErrorHandler from "../middleware/error.js";
import {Project} from "../models/project.js"
export const getProjectByStudent = async (studentId) => {
    return await Project.findOne({ student: studentId }).sort({ createdAt: -1 });
}

export const createProject = async (projectData) => {
    const project = new Project(projectData);
    await project.save();
    return project;
};

export const getProjectById = async (projectId, files) => {
    const project = await Project.findById(projectId)

    if(!project) {
        throw new ErrorHandler("Project not found", 404);
    }
    const fileMetaData = files.map(file=>({
        fileType: file.mimetype,
        fileUrl: file.path,
        originalName: file.originalName,
        uploadedAt: new Data(),
    }));

    project.files.push(...fileMetaData);
    await project.save();

    return project;
};