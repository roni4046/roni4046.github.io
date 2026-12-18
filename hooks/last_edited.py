"""Tambahkan cap waktu 'Terakhir diedit' ke bawah setiap halaman.

Waktu diambil dari commit Git terakhir yang menyentuh file tersebut,
lalu ditampilkan dalam zona waktu Asia/Jakarta dengan nama bulan Indonesia.
"""

import subprocess
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

BULAN = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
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
            f"{waktu.day} {BULAN[waktu.month - 1]} {waktu.year} "
            f"{waktu.hour:02d} {waktu.minute:02d}"
        )
        return f"{markdown.rstrip()}\n\n---\n\n*Terakhir diedit : {cap}*\n"
    except Exception:
        return markdown
