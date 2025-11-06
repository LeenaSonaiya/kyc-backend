import multer from "multer";


const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, process.env.UPLOAD_DIR || "uploads"),
  filename: (req, file, cb) => {
    const ext = file.originalname.split(".").pop();
    cb(null, Date.now() + "-" + Math.round(Math.random()*1e9) + "." + ext);
  }
});

export const upload = multer({ storage });
