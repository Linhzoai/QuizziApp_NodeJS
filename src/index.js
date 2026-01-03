const express = require("express");
const morgan = require("morgan");
const path = require("path");
const { engine } = require("express-handlebars");
const app = express();
const port = 3000;
const router = require("./routes");
const db = require("./config/database/index");
const filterMiddleware = require("./app/middleware/filterMiddlleware");
const handlebar = require('./helper/handlebar');
const methodOverride = require('method-override');
//tạo kết nối tới database
db.connectDB();

//Khai báo middleware
app.use(express.urlencoded({ extended: true, limit: '10mb' })); // Parse form data
app.use(express.json({limit:'10mb'})); // Parse JSON data
//Theo dõi request
//app.use(morgan("combined"));
app.engine(
  "hbs",
  engine({
    extname: "hbs",
    helpers: handlebar,
    runtimeOptions: { 
      allowProtoPropertiesByDefault: true,
      allowProtoMethodsByDefault: true,
    },
  })
);
app.use(methodOverride('_method'));
//Khai báo view engine
app.set("view engine", "hbs");
app.set("views", "./src/resources/views");
//Khai báo public
app.use(express.static(path.join(__dirname, "public")));

//Khai báo router
router(app);
//Khai báo middleware
app.use(filterMiddleware);
app.listen(port, () => {
  console.log(`server đang chạy tại http://localhost:${port}`);
});
