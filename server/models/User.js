import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    fname: {
      type: String,
      required: true,
    },
    lname: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },

    carbonFootprint: [
      {
        year: Number,
        month: Number,
        day: Number,
        categories: {
          transport: Number,
          electricity: Number,
          others: Number,
        },
        appliances: {
          acHours: { type: Number, default: 0 },
          acPeople: { type: Number, default: 1 },
          fanHours: { type: Number, default: 0 },
          fanPeople: { type: Number, default: 1 },
          lightHours: { type: Number, default: 0 },
          lightPeople: { type: Number, default: 1 },
          otherHours: { type: Number, default: 0 },
          otherPeople: { type: Number, default: 1 },
        },
      },
    ],

    // ===== Add this field =====
    earnedBadges: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Badge",
      },
    ],
  },
  {
    timestamps: true,
  }
);

userSchema.methods.matchPassword = async function (enteredPasseword) {
  return await bcrypt.compare(enteredPasseword, this.password);
};

// Encrypt password using bcrypt
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model("User", userSchema);
export default User;
