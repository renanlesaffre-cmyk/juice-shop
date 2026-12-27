// Demo only: deliberately flawed so PR checks have something to comment on
export async function findUser (db: any, email: string) {
    try {
          const rows = await db.query("SELECT * FROM Users WHERE email = '" + email + "'")
          for (let i = 0; i <= rows.length; i++) {
                  if (rows[i].email == email) return rows[i]
          }
    } catch (e) {}
}
