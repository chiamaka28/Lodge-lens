import type { UploadSignature, UploadSignatureResponse } from '@/types/owner';

const MAX_FILES = 10; // matches the backend limit
const MAX_FILE_SIZE_MB = 5;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export async function getUploadSignature(access: string | null): Promise<UploadSignature> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/uploads/signature`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${access}`,
    },
  });

  if (!response.ok) {
    throw new Error('Could not prepare the photo upload. Please try again.');
  }

  const data: UploadSignatureResponse = await response.json();
  return data.data;
}

function validateFiles(files: File[]) {
  if (files.length < 1 || files.length > MAX_FILES) {
    throw new Error(`Choose between 1 and ${MAX_FILES} photos.`);
  }

  for (const file of files) {
    if (!ALLOWED_TYPES.includes(file.type)) {
      throw new Error(`${file.name} must be a JPG, PNG or WebP image.`);
    }

    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      throw new Error(`${file.name} is larger than ${MAX_FILE_SIZE_MB} MB.`);
    }
  }
}

async function uploadOne(file: File, sig: UploadSignature): Promise<string> {
  const form = new FormData();
  form.append('file', file);
  form.append('api_key', sig.apiKey);
  form.append('timestamp', String(sig.timestamp));
  form.append('folder', sig.folder);
  form.append('signature', sig.signature);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`, {
    method: 'POST',
    body: form,
  });

  if (!response.ok) {
    throw new Error(`Could not upload ${file.name}. Please try again.`);
  }

  const data: { secure_url?: string } = await response.json();

  if (!data.secure_url) {
    throw new Error(`Upload of ${file.name} returned no URL.`);
  }

  return data.secure_url;
}

/** Uploads the photos straight to Cloudinary and returns their URLs, in order. */
export async function uploadImages(files: File[], access: string | null): Promise<string[]> {
  validateFiles(files);

  // One signature is valid for every photo in this batch.
  const signature = await getUploadSignature(access);

  return Promise.all(files.map((file) => uploadOne(file, signature)));
}
