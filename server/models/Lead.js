const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({

  name:{
    type:String,
    required:true
  },

  company:{
    type:String
  },

  email:{
    type:String,
    required:true
  },

  phone:{
    type:String
  },

  source:{
    type:String
  },

  priority:{
    type:String,
    enum:["High","Medium","Low"],
    default:"Medium"
  },

  status:{
    type:String,
    enum:[
      "New",
      "Contacted",
      "Qualified",
      "Proposal Sent",
      "Converted",
      "Lost",
      "Active"
    ],
    default:"New"
  },

  notes:{
    type:String
  }

},{
  timestamps:true
});

module.exports = mongoose.model("Lead", leadSchema);