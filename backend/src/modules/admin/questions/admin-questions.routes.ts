import { Router } from "express";
import { authenticate } from "../../../core/middleware/authenticate.middleware.js";
import { authorize } from "../../../core/middleware/authorize.middleware.js";
import { createUploadMiddleware } from "../../../core/middleware/upload.middleware.js";
import { UserRole } from "../../users/index.js";
import { adminQuestionsController } from "./admin-questions.controller.js";

const router = Router();

const pdfUpload = createUploadMiddleware({
  allowedMimeTypes: ["application/pdf"],
  maxFileSize: 15 * 1024 * 1024, // 15MB question paper PDF limit
});

router.use(authenticate, authorize(UserRole.ADMIN));

router.get("/", adminQuestionsController.getQuestions);
router.post("/extract-pdf", pdfUpload.single("file"), adminQuestionsController.extractPdfQuestions);
router.post("/bulk", adminQuestionsController.bulkImportQuestions);
router.delete("/:id", adminQuestionsController.deleteQuestion);

export default router;
