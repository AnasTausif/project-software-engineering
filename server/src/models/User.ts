import { Schema, model } from 'mongoose'; import { roles } from '../types/domain.js';
const schema=new Schema({name:{type:String,required:true,trim:true,maxlength:100},email:{type:String,required:true,unique:true,lowercase:true,trim:true,index:true},passwordHash:{type:String,required:true,select:false},role:{type:String,enum:roles,required:true,index:true},accountStatus:{type:String,enum:['ACTIVE','DISABLED'],default:'ACTIVE',index:true},department:{type:String,maxlength:100},lastLoginAt:Date},{timestamps:true});
export const User=model('User',schema);
