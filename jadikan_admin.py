#!/usr/bin/env python3
"""Jalankan di Cloud Shell: python3 jadikan_admin.py email-admin@gmail.com
Mencari akun Google milik email itu, lalu mendaftarkan UID-nya sebagai admin di aturan Firestore."""
import json, os, re, subprocess, sys, tempfile

PROJECT = "belajar-bahasa-jepang-d66f0"
if len(sys.argv) != 2 or not re.fullmatch(r"[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+", sys.argv[1]):
    sys.exit("Pakai: python3 jadikan_admin.py email-admin@gmail.com")
email = sys.argv[1].lower()

with tempfile.TemporaryDirectory() as tmp:  # berisi data akun, dihapus otomatis
    path = os.path.join(tmp, "u.json")
    subprocess.run(["firebase", "auth:export", path, "--format=json", "--project", PROJECT], check=True)
    users = json.load(open(path)).get("users", [])

# Hanya akun yang emailnya dibuktikan oleh Google
uids = [u["localId"] for u in users
        if any(p.get("providerId") == "google.com" and (p.get("email") or "").lower() == email
               for p in u.get("providerUserInfo", []))]
if not uids:
    print("\nTidak ada akun Google dengan email itu. Akun Google yang ada:")
    for u in users:
        for p in u.get("providerUserInfo", []):
            if p.get("providerId") == "google.com":
                print(" -", p.get("email"), "| email akun:", u.get("email"))
    sys.exit("Aturan TIDAK diubah.")
print("\nAkun admin ditemukan:", len(uids))

rules = open("firestore.rules").read()
new = """function isAdmin() {
      return request.auth != null
        && (request.auth.uid in [%s]
          || (request.auth.token.email_verified == true
            && request.auth.token.email == '%s'));
    }""" % (", ".join("'%s'" % x for x in uids), email)
rules, n = re.subn(r"function isAdmin\(\) \{.*?\n    \}", lambda m: new, rules, flags=re.S)
if n != 1:
    sys.exit("Bentuk firestore.rules tidak dikenali. Aturan TIDAK diubah.")
open("firestore.rules", "w").write(rules)
json.dump({"firestore": {"rules": "firestore.rules"}}, open("firebase.json", "w"))
subprocess.run(["firebase", "deploy", "--only", "firestore:rules", "--project", PROJECT], check=True)
