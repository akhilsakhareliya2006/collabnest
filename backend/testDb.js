import 'dotenv/config';
import connectDB from './config/database.js';
import File from './models/File.js';

async function checkFiles() {
  await connectDB();
  const files = await File.find({});
  console.log(`Found ${files.length} files`);
  files.forEach(f => console.log(f.fileUrl));
  process.exit(0);
}
checkFiles();
