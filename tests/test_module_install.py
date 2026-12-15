import json, subprocess, sys, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from core.module_system import ModuleManager
root = Path(__file__).resolve().parents[1]
out = subprocess.check_output([sys.executable, "tools/build_module.py", "modules_src/sample_node_pool"], cwd=root, text=True)
pkg, sha = out.split()
with tempfile.TemporaryDirectory() as tmp:
    mm = ModuleManager(Path(tmp))
    m = mm.install(root / pkg, sha)
    assert m["id"] == "node_pool" and mm.installed()[0]["version"] == "0.1.0"
    (Path(tmp) / "node_pool" / "data").mkdir(); (Path(tmp) / "node_pool" / "data" / "keep.txt").write_text("x")
    mm.install(root / pkg, sha)  # update keeps data
    assert (Path(tmp) / "node_pool" / "data" / "keep.txt").exists()
    try:
        mm.install(root / pkg, "0" * 64); raise AssertionError("bad hash accepted")
    except ValueError: pass
    assert mm.uninstall("node_pool") and mm.installed() == []
print("PASS module install/update/uninstall/hash")
