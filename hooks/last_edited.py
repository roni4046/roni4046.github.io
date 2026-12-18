"""Tambahkan cap waktu 'Last Updated' ke bawah setiap halaman.

Waktu diambil dari commit Git terakhir yang menyentuh file tersebut,
lalu ditampilkan dalam zona waktu Asia/Jakarta (WIB).
"""

import subprocess
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

BULAN = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
]


def on_page_markdown(markdown, page, config, files):
    try:
        repo = Path(config.docs_dir).parent.resolve()
        berkas = Path(page.file.abs_src_path).resolve().relative_to(repo).as_posix()
        hasil = subprocess.run(
            ["git", "log", "-1", "--format=%cI", "--", berkas],
            cwd=repo,
            capture_output=True,
            text=True,
            check=True,
            timeout=10,
        ).stdout.strip()
        if not hasil:
            return markdown
        waktu = datetime.fromisoformat(hasil).astimezone(ZoneInfo("Asia/Jakarta"))
        cap = (
            f"{waktu.day} {BULAN[waktu.month - 1]} {waktu.year}, "
            f"{waktu.hour:02d}:{waktu.minute:02d} WIB"
        )
        return f"{markdown.rstrip()}\n\n---\n\n*Last Updated: {cap}*\n"
    except Exception:
        return markdown
