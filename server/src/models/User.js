import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    // sparse: users without an email (or mobile) do not clash with each other
    email: { type: String, unique: true, sparse: true },
    mobile: { type: String, unique: true, sparse: true },
    // select: false keeps the hash out of every query unless we ask for it
    passwordHash: { type: String, required: true, select: false },
  },
  { timestamps: true },
);

userSchema.methods.toPublic = function toPublic() {
  return { id: this.id, name: this.name, contact: this.email ?? this.mobile };
};

export default mongoose.model('User', userSchema);