import db from "../../../lib/db";

// ====== PUT: Update catatan berdasarkan ID ======
export async function PUT(request, { params }) {
  const { id } = await params;   


  try {
    const { judul, isi } = await request.json(); // beda dari req.body

    await db.query(
      "UPDATE tb_catatan SET judul = ?, isi = ?, tanggal = CURRENT_TIMESTAMP WHERE id = ?",
  [judul, isi, id]
    );

    return Response.json(
      { message: "Berhasil update catatan" },
      { status: 200 }
    );
  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// ====== DELETE: Hapus catatan berdasarkan ID ======
export async function DELETE(request, { params }) {
  const { id } = await params;

  try {
    await db.query("DELETE FROM tb_catatan WHERE id = ?", [id]);

    return Response.json(
      { message: "Berhasil hapus catatan" },
      { status: 200 }
    );
  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
