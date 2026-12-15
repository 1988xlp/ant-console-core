"""Build a .antmod package from modules_src/<id>/ and print its sha256."""
import hashlib, json, sys, zipfile
from pathlib import Path
src = Path(sys.argv[1]); manifest = json.loads((src / "module.json").read_text(encoding="utf-8"))
out = Path("dist") / f"{manifest['id']}-{manifest['version']}.antmod"; out.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as zf:
    for f in sorted(src.rglob("*")):
        if f.is_file(): zf.write(f, f.relative_to(src))
print(out, hashlib.sha256(out.read_bytes()).hexdigest())
