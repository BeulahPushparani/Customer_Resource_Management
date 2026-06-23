const Customer = require("../models/Customer");
const Lead = require("../models/Lead");
const Sale = require("../models/Sale");
const Task = require("../models/Task");

exports.getDashboardStats = async(req,res)=>{

try{

const totalCustomers =
await Customer.countDocuments();

const totalLeads =
await Lead.countDocuments();

const pendingTasks =
await Task.countDocuments({
status:"Pending"
});

const sales =
await Sale.find();

const totalRevenue =
sales.reduce(
(sum,sale)=>
sum + sale.amount,
0
);

res.json({

totalCustomers,
totalLeads,
pendingTasks,
totalRevenue

});
const recentLeads =
await Lead.find()
.sort({ createdAt: -1 })
.limit(5);

res.json({

totalCustomers,
totalLeads,
pendingTasks,
totalRevenue,
recentLeads   // ADD THIS

});

}
catch(error){

res.status(500).json({
message:error.message
});

}

};