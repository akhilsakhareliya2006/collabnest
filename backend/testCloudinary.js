import cloudinary from 'cloudinary';
import dotenv from 'dotenv';
dotenv.config();

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

async function test() {
  try {
    const res = await cloudinary.v2.api.ping();
    console.log("Cloudinary ping successful:", res);
  } catch (error) {
    console.error("Cloudinary ping failed:", error);
  }
}
test();
