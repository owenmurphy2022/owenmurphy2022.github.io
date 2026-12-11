#!/usr/bin/env python3
"""Bundle selected Astro project source and configuration files into a single text file."""

from pathlib import Path

# ==============================================================================
# 1. 包含路径列表 (直接用 Cmd + / 注释或取消注释某一行即可)
#    支持填写：文件夹路径（包含其下所有子文件）或 具体文件路径
# ==============================================================================
INCLUDED_PATHS = [
    # --- 核心配置与工程文件 ---
    # "package.json",
    # "astro.config.mjs",
    # "tsconfig.json",
    # ".prettierrc.mjs",
    # "pnpm-workspace.yaml",
    # "cors.json",
    # ".github/workflows/deploy.yml",

    # --- 源码目录 ---
    "src/config",
    "src/i18n",
    # "src/layouts",
    "src/lib",
    # "src/styles",
    "src/pages",

    # --- 组件细分 (也可以直接启用整行 "src/components") ---
    "src/components",
    # "src/components/layout",
    # "src/components/ui",
    # "src/components/sections/about",
    # "src/components/sections/education",
    # "src/components/sections/group",
    # "src/components/sections/home",
    # "src/components/sections/learning",
    # "src/components/sections/life",
    # "src/components/sections/media",
    # "src/components/sections/places",
    # "src/components/sections/projects",
    # "src/components/sections/publications",
    # "src/components/sections/research",
    # "src/components/sections/teaching",
    # "src/components/sections/timeline",

    # --- 数据文件 ---
    "src/data/index.ts",
    "src/data/schema.ts",
    "src/data/types.ts",
    "src/data/en",
    "src/data/zh",

    # --- 其他目录 ---
    # "design",
    # "public",
]

# ==============================================================================
# 2. 单独排除项 (开启了整个大目录后，想临时剔除其中某个文件时取消注释)
# ==============================================================================
EXCLUDED_SUBPATHS = [
    # "src/data/en/places.ts",
    # "src/data/zh/places.ts",
]

# 全局忽略的垃圾目录与二进制后缀（兜底保护）
IGNORED_DIRS = {
    ".git", ".astro", "node_modules", "dist", "build",
    "__pycache__", ".pytest_cache", ".venv", "venv", ".idea", ".vscode",
}

IGNORED_EXTENSIONS = {
    ".png", ".jpg", ".jpeg", ".webp", ".svg", ".ico", ".gif",
    ".woff", ".woff2", ".ttf", ".eot", ".pdf", ".zip", ".pyc", ".lock",
}

MAX_FILE_SIZE_BYTES = 512 * 1024  # 512 KB


def is_binary_file(path: Path) -> bool:
    """Detect binary files by checking for null bytes in the initial chunk."""
    try:
        with open(path, "rb") as f:
            return b"\x00" in f.read(8192)
    except OSError:
        return True


def is_path_enabled(rel_path_str: str) -> bool:
    """Check if a relative POSIX path matches any active rule in INCLUDED_PATHS."""
    for excl in EXCLUDED_SUBPATHS:
        excl_clean = excl.strip("/")
        if rel_path_str == excl_clean or rel_path_str.startswith(excl_clean + "/"):
            return False

    for target in INCLUDED_PATHS:
        target_clean = target.strip("/")
        if rel_path_str == target_clean or rel_path_str.startswith(target_clean + "/"):
            return True

    return False


def collect_and_dump(
    root_dir: str = ".", output_file: str = "repo_dump_all.txt"
) -> None:
    root = Path(root_dir).resolve()
    out_path = Path(output_file).resolve()

    count = 0
    with open(out_path, "w", encoding="utf-8") as out:
        for path in sorted(root.rglob("*")):
            if path.resolve() == out_path or path.is_dir():
                continue

            if any(part in IGNORED_DIRS for part in path.parts):
                continue

            if path.suffix.lower() in IGNORED_EXTENSIONS:
                continue

            rel_path = path.relative_to(root)
            rel_path_posix = rel_path.as_posix()

            if not is_path_enabled(rel_path_posix):
                continue

            if path.stat().st_size > MAX_FILE_SIZE_BYTES or is_binary_file(path):
                print(f"Skipping large/binary file: {rel_path_posix}")
                continue

            try:
                content = path.read_text(encoding="utf-8")
            except UnicodeDecodeError:
                print(f"Skipping non-UTF-8 file: {rel_path_posix}")
                continue
            except Exception as e:
                print(f"Skipping {rel_path_posix} due to read error: {e}")
                continue

            separator = "=" * 80
            out.write(f"\n{separator}\n")
            out.write(f"FILE: {rel_path_posix}\n")
            out.write(f"{separator}\n\n")
            out.write(content)
            if not content.endswith("\n"):
                out.write("\n")

            count += 1
            print(f"Added: {rel_path_posix}")

    size_mb = out_path.stat().st_size / (1024 * 1024)
    print(f"\nDone! Extracted {count} files into: {out_path} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    collect_and_dump(root_dir=".", output_file="repo_dump_all.txt")