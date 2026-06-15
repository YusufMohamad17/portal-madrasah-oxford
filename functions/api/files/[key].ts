interface Env {
  MADRASAH_R2_BUCKET: R2Bucket;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const key = context.params.key;
  if (!key) {
    return new Response("Nama berkas tidak disertakan.", { status: 400 });
  }

  const { MADRASAH_R2_BUCKET } = context.env;
  if (!MADRASAH_R2_BUCKET) {
    return new Response("Binding R2 'MADRASAH_R2_BUCKET' tidak terdeteksi di server.", { status: 500 });
  }

  try {
    const object = await MADRASAH_R2_BUCKET.get(key as string);
    if (!object) {
      return new Response("Berkas tidak ditemukan di R2 storage.", { status: 404 });
    }

    const headers = new Headers();
    
    // Tulis metadata HTTP (contentType, contentLanguage, dll) yang tersimpan di R2 ke response headers
    object.writeHttpMetadata(headers);
    headers.set("etag", object.httpEtag);
    
    // Set caching yang optimal untuk browser
    headers.set("Cache-Control", "public, max-age=31536000"); 
    
    // Izinkan CORS agar bisa diakses oleh web jika dideploy lintas domain
    headers.set("Access-Control-Allow-Origin", "*");

    return new Response(object.body, { headers });
  } catch (err: any) {
    return new Response(`Kesalahan Server: ${err.message}`, { status: 500 });
  }
};

export const onRequestOptions: PagesFunction<Env> = async () => {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    }
  });
};
