import mongoose from 'mongoose';
import passportLocalMongoose from 'passport-local-mongoose';

const plmUserSchema = new mongoose.Schema({});

plmUserSchema.plugin(passportLocalMongoose);

export default mongoose.model('plm_users', plmUserSchema, 'plm_users');
