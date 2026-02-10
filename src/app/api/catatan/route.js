import db from "../../lib/db";

// ====== GET: Ambil semua catatan ======
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM tb_catatan ORDER BY tanggal DESC"
    );

    return Response.json(rows, { status: 200 });
  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// ====== POST: Tambah catatan ======
export async function POST(request) {
  try {
    const { judul, isi } = await request.json(); // <-- beda dari req.body

    await db.query(
      "INSERT INTO tb_catatan (judul, isi) VALUES (?, ?)",
      [judul, isi]
    );

    return Response.json(
      { message: "Berhasil menambah catatan" },
      { status: 201 }
    );
  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
