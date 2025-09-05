import formidable from 'formidable';
import { db } from '@/lib/db';
import path from 'path';

export const config = {
  api: { bodyParser: false },
};

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const form = new formidable.IncomingForm();
    form.uploadDir = path.join(process.cwd(), 'public/schoolImages');
    form.keepExtensions = true;

    form.parse(req, async (err, fields, files) => {
      if (err) return res.status(500).json({ error: 'File upload error' });

      const { name, address, city, state, contact, email_id } = fields;
      const imageFile = files.image?.newFilename;

      try {
        await db.query(
          `INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [name, address, city, state, contact, `/schoolImages/${imageFile}`, email_id]
        );
        res.status(200).json({ message: 'School added successfully!' });
      } catch (e) {
        res.status(500).json({ error: e.message });
      }
    });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}