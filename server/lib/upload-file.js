import multer from "multer";

const storage = multer.memoryStorage({});

const multerHandler = multer({ storage: storage });

export default multerHandler;
