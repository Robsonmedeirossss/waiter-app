import multer from "multer";

export const upload = multer({
  storage: multer.diskStorage({
    destination(req, file, callback) {
      callback(null, 'uploads/');
    },
    filename(req, file, callback) {

      const splitNamePerExtension = file.originalname.split('.');

      const fileName = splitNamePerExtension.length > 1
        ? file.originalname 
        : `${splitNamePerExtension[0]}.png`;

      callback(null, `${Date.now()}${fileName}`);
    },
  })
});
