
import express from "express";

import {
    getAvailableSupervisors,
    getStudentProject,
    getSupervisor,
    requestSupervisor,
    submitProposal,
    uploadFiles
} from "../controllers/studentControllers.js";

import {
    isAuthenticated,
    isAuthorized
} from "../middleware/userMiddleware.js";

import {
    handleUploadError,
    upload
} from "../middleware/upload.js";


const router = express.Router();

// Get Student Project
router.post(
    "/project",
    isAuthenticated,
    isAuthorized("Student"),
    getStudentProject
);

// Submit Project Proposal
router.post(
    "/project-proposal",
    isAuthenticated,
    isAuthorized("Student"),
    submitProposal
);

// Upload Project Files
router.post(
    "/upload/:projectId",
    isAuthenticated,
    isAuthorized("Student"),
    upload.array("files", 10),
    handleUploadError,
    uploadFiles
);

// Get Available Supervisors
router.get(
    "/fetch-supervisors",
    isAuthenticated,
    isAuthorized("Student"),
    getAvailableSupervisors
);
router.get(
    "/supervisor",
    isAuthenticated,
    isAuthorized("Student"),
    getSupervisor
);

router.post(
    "/request-supervisor",
    isAuthenticated,
    isAuthorized("Student"),
    requestSupervisor
);
export default router;
