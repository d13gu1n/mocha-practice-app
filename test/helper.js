const mongoose = require("mongoose");
mongoose.Promise = global.Promise;

before((done) => {
    mongoose.connect("mongodb://localhost/mongotube", {
        useUnifiedTopology: true
    });
    mongoose.connection.once("open", () => {
        console.log("Connected to Mongoose!!");
        done();
    }).on("error", (error) => {
        console.log("Error ---> ", error);
    });
});