const Customer = require("../models/Customer");

// Add Customer
exports.addCustomer = async(req,res)=>{

try{

const existingCustomer =
await Customer.findOne({
email:req.body.email
});

if(existingCustomer){

return res.status(400).json({
message:"Customer email already exists"
});

}

const customer =
await Customer.create(req.body);

res.status(201).json(customer);

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

// Get Customers
exports.getCustomers = async(req,res)=>{

try{

const customers =
await Customer.find();

res.json(customers);

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

// Delete Customer
exports.deleteCustomer = async(req,res)=>{

try{

await Customer.findByIdAndDelete(
req.params.id
);

res.json({
message:"Customer Deleted"
});

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

// Update Customer
exports.updateCustomer = async(req,res)=>{

try{

const customer =
await Customer.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(customer);

}
catch(error){

res.status(500).json({
message:error.message
});

}

};