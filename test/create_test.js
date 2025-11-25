const { Student } = require("../App/student");
const assert = require("assert");

describe("Create Records", () => {
    it("Create a user in DB", () => {
        const geek = new Student({ name: "geek" });
        geek.save().then(() => {
            assert(!geek.isNew)
        }).catch((e) => {
            console.log("Error ---> ", e);
        })
    });
});