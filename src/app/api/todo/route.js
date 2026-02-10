import db from "../../lib/db";

// ====================
// GET: ambil semua todo
// ====================
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM tb_todo ORDER BY created_at DESC"
    );

    return new Response(JSON.stringify(rows), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: "Server error" }),
      { status: 500 }
    );
  }
}

// ====================
// POST: tambah todo
// ====================
export async function POST(request) {
  try {
    const { text } = await request.json();

    if (!text) {
      return new Response(
        JSON.stringify({ error: "Text tidak boleh kosong" }),
        { status: 400 }
      );
    }

    const [result] = await db.query(
      "INSERT INTO tb_todo (text, status) VALUES (?, 'pending')",
      [text]
    );

    const [row] = await db.query(
      "SELECT * FROM tb_todo WHERE id = ?",
      [result.insertId]
    );

    return new Response(JSON.stringify(row[0]), { status: 201 });
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: "Server error" }),
      { status: 500 }
    );
  }
}

// ====================
// PUT: update todo
// ====================
export async function PUT(request) {
  try {
    const { id, text, status } = await request.json();

    if (!id || !text || !status) {
      return new Response(
        JSON.stringify({ error: "Data tidak lengkap" }),
        { status: 400 }
      );
    }

    await db.query(
      "UPDATE tb_todo SET text = ?, status = ? WHERE id = ?",
      [text, status, id]
    );

    const [row] = await db.query(
      "SELECT * FROM tb_todo WHERE id = ?",
      [id]
    );

    return new Response(JSON.stringify(row[0]), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: "Server error" }),
      { status: 500 }
    );
  }
}

// ====================
// DELETE: hapus todo
// ====================
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return new Response(
        JSON.stringify({ error: "ID tidak ditemukan" }),
        { status: 400 }
      );
    }

    await db.query("DELETE FROM tb_todo WHERE id = ?", [id]);

    return new Response(
      JSON.stringify({ message: "Todo deleted" }),
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: "Server error" }),
      { status: 500 }
    );
  }
}
