import QRCode from 'qrcode';

export interface CloudinaryUploadResult {
  url: string;
  secureUrl: string;
  publicId: string;
  qrCodeUrl: string;
}

/**
 * Computes SHA-1 hex hash for Cloudinary signed requests
 */
async function generateSha1(message: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-1', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Uploads generated image directly to Cloudinary folder 'MCIT-Leap26'
 * using signed authentication (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET)
 * and generates a high-resolution QR code data URL pointing to the Cloudinary hosted image.
 */
export async function uploadImageToCloudinary(
  imageSrc: string,
  metadata?: {
    career?: string;
    prompt?: string;
  }
): Promise<CloudinaryUploadResult> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || '';
  const apiKey = process.env.CLOUDINARY_API_KEY || '';
  const apiSecret = process.env.CLOUDINARY_API_SECRET || '';
  const folder = 'MCIT-Leap26';

  if (!cloudName || !apiKey || !apiSecret) {
    console.warn(
      '[Cloudinary] Missing configurations in .env.local: CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, or CLOUDINARY_API_SECRET'
    );
  }

  const timestamp = Math.floor(Date.now() / 1000).toString();

  // Cloudinary requires sorted parameters for signature generation
  const paramsToSign: Record<string, string> = {
    folder,
    timestamp,
  };

  const sortedParamsString = Object.keys(paramsToSign)
    .sort()
    .map((key) => `${key}=${paramsToSign[key]}`)
    .join('&');

  const stringToSign = `${sortedParamsString}${apiSecret}`;
  const signature = await generateSha1(stringToSign);

  const formData = new FormData();
  formData.append('file', imageSrc);
  formData.append('api_key', apiKey);
  formData.append('timestamp', timestamp);
  formData.append('signature', signature);
  formData.append('folder', folder);

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

  let responseData: any = null;
  let lastError: any = null;
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Cloudinary HTTP ${res.status}: ${errorText}`);
      }

      responseData = await res.json();
      if (responseData.secure_url || responseData.url) {
        break;
      }
    } catch (err) {
      lastError = err;
      console.warn(`[Cloudinary Direct Upload] Attempt ${attempt} failed:`, err);
      if (attempt < maxAttempts) {
        const delay = Math.pow(2, attempt) * 1000;
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }

  const secureUrl = responseData?.secure_url || responseData?.url;
  if (!secureUrl) {
    throw lastError || new Error('Failed to retrieve hosted image URL from Cloudinary');
  }

  // Compose target URL with Photobooth Viewer endpoint
  const viewerBaseUrl = 'https://photobooth-viewer.vercel.app/?url=';
  const targetViewerUrl = `${viewerBaseUrl}${encodeURIComponent(secureUrl)}`;

  // Generate QR code pointing to the photobooth viewer
  let qrCodeUrl = '';
  try {
    qrCodeUrl = await QRCode.toDataURL(targetViewerUrl, {
      width: 512,
      margin: 2,
      color: {
        dark: '#030712',
        light: '#FFFFFF',
      },
    });
  } catch (qrErr) {
    console.warn('[QR Generator] QRCode.toDataURL error, using fallback endpoint:', qrErr);
    qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(targetViewerUrl)}`;
  }

  return {
    url: responseData.url || secureUrl,
    secureUrl,
    publicId: responseData.public_id || '',
    qrCodeUrl,
  };
}
