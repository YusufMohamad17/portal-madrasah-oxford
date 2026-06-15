interface Env {
  MADRASAH_R2_BUCKET: R2Bucket;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json",
};

export const onRequestOptions: PagesFunction<Env> = async () => {
  return new Response(null, { headers: CORS_HEADERS });
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { MADRASAH_R2_BUCKET } = context.env;
  if (!MADRASAH_R2_BUCKET) {
    return new Response(JSON.stringify({ error: "Binding R2 'MADRASAH_R2_BUCKET' tidak terdeteksi di Cloudflare." }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }

  try {
    const formData = await context.request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return new Response(JSON.stringify({ error: "File tidak ditemukan dalam request." }), {
        status: 400,
        headers: CORS_HEADERS
      });
    }

    // Buat nama file unik
    const fileExtension = file.name.split(".").pop() || "jpg";
    const uniqueKey = `${crypto.randomUUID()}.${fileExtension}`;

    // Upload ke R2
    const fileData = await file.arrayBuffer();
    await MADRASAH_R2_BUCKET.put(uniqueKey, fileData, {
      httpMetadata: {
        contentType: file.type || "image/jpeg",
      }
    });

    // Mengembalikan URL internal proxy kita
    const fileUrl = `/api/files/${uniqueKey}`;

    return new Response(JSON.stringify({ success: true, url: fileUrl, filename: uniqueKey }), {
      headers: CORS_HEADERS
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
};
