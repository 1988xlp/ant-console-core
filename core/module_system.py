"""ANT reset core: module package install/update/uninstall.

A module package (.antmod) is a zip containing module.json plus backend/
ui files. Packages are downloaded from Leo's server, verified by SHA-256
against the signed catalog, then installed into the user modules dir.
Core never changes when a module updates.
"""
import hashlib, json, shutil, zipfile
from pathlib import Path

REQUIRED = ("id", "name", "version", "core_api", "entry")

def _safe_members(zf):
    for info in zf.infolist():
        p = Path(info.filename)
        if p.is_absolute() or ".." in p.parts:
            raise ValueError(f"unsafe path in package: {info.filename}")
        yield info

def read_manifest(package: Path) -> dict:
    with zipfile.ZipFile(package) as zf:
        manifest = json.loads(zf.read("module.json").decode("utf-8"))
    missing = [k for k in REQUIRED if k not in manifest]
    if missing:
        raise ValueError(f"module.json missing {missing}")
    return manifest

def verify(package: Path, sha256: str) -> bool:
    return hashlib.sha256(package.read_bytes()).hexdigest() == sha256.lower()

class ModuleManager:
    def __init__(self, modules_dir: Path, core_api: str = "1"):
        self.dir = Path(modules_dir); self.dir.mkdir(parents=True, exist_ok=True)
        self.core_api = core_api

    def installed(self):
        out = []
        for child in sorted(self.dir.iterdir()):
            mf = child / "module.json"
            if mf.is_file():
                out.append(json.loads(mf.read_text(encoding="utf-8")))
        return out

    def install(self, package: Path, sha256: str = "") -> dict:
        package = Path(package)
        if sha256 and not verify(package, sha256):
            raise ValueError("package hash mismatch, refused")
        manifest = read_manifest(package)
        if str(manifest["core_api"]) != self.core_api:
            raise ValueError(f"module needs core_api {manifest['core_api']}, core is {self.core_api}")
        target = self.dir / manifest["id"]
        staging = self.dir / (manifest["id"] + ".staging")
        if staging.exists(): shutil.rmtree(staging)
        staging.mkdir(parents=True)
        with zipfile.ZipFile(package) as zf:
            for info in _safe_members(zf):
                zf.extract(info, staging)
        # keep user data across updates
        if (target / "data").is_dir():
            shutil.copytree(target / "data", staging / "data", dirs_exist_ok=True)
        if target.exists(): shutil.rmtree(target)
        staging.rename(target)
        return manifest

    def uninstall(self, module_id: str, keep_data: bool = True):
        target = self.dir / module_id
        if not target.is_dir(): return False
        if keep_data and (target / "data").is_dir():
            keep = self.dir / (module_id + ".data-backup")
            if keep.exists(): shutil.rmtree(keep)
            shutil.copytree(target / "data", keep)
        shutil.rmtree(target)
        return True
