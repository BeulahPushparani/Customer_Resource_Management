const express = require("express");

const router =
express.Router();

const {

addCustomer,
getCustomers,
deleteCustomer,
updateCustomer

}
=
require("../controllers/customerController");

router.post("/",addCustomer);

router.get("/",getCustomers);

router.delete("/:id",deleteCustomer);

router.put("/:id",updateCustomer);

module.exports = router;