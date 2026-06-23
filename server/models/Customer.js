const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({

  name:{
    type:String,
    required:true
  },

  company:{
    type:String,
    required:true
  },

  email:{
    type:String,
    required:true,
    unique:true
  },

  phone:{
    type:String,
    required:true
  },

  status:{
    type:String,
    enum:["Active","Inactive","Potential"],
    default:"Potential"
  },

  address:{
    type:String
  }

},
{
  timestamps:true
});

module.exports =
mongoose.model("Customer",customerSchema);