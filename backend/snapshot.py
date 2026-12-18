"""Offline SQLite archive for encrypted Drift V1 snapshots; not a network service."""
import sqlite3,sys,json,hashlib,pathlib
def store(path,db):
    raw=pathlib.Path(path).read_bytes()
    obj=json.loads(raw)
    if obj.get("version")!=1 or not all(obj.get(k) for k in ("data","iv","salt")):
        raise ValueError("Expected .drift format 1")
    digest=hashlib.sha256(raw).hexdigest()
    with sqlite3.connect(db) as conn:
        conn.execute("CREATE TABLE IF NOT EXISTS snapshots(sha TEXT PRIMARY KEY, created TEXT DEFAULT CURRENT_TIMESTAMP, payload BLOB NOT NULL)")
        conn.execute("INSERT OR IGNORE INTO snapshots(sha,payload) VALUES(?,?)",(digest,raw))
    return digest
if __name__=='__main__':
    print(store(sys.argv[1],"archive.sqlite"))
