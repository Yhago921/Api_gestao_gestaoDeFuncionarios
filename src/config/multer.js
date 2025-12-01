const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { uuid } = require("uuidv4");
const uploadPath = path.join(__dirname, "uploads");

const data = new Date();

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const timestamp = `${data.getFullYear()}${
      data.getMonth() + 1
    }${data.getDate()}_${data.getHours()}${data.getMinutes()}${data.getSeconds()}`;

    cb(null, `${uuid()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });

module.exports = upload;
