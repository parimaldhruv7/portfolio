"""Build backend/dist/lambda.zip for AWS Lambda (Linux, Python 3.12).

Run from anywhere:  python backend/build_lambda.py

Packages are installed as Linux wheels, so the zip works on Lambda even when
this script runs on Windows or macOS.
"""
import shutil
import subprocess
import sys
import zipfile
from pathlib import Path

BACKEND = Path(__file__).resolve().parent
DIST = BACKEND / "dist"
PACKAGE = DIST / "package"
ZIP_PATH = DIST / "lambda.zip"

PYTHON_VERSION = "3.12"  # must match the Lambda runtime you choose
LAMBDA_SIZE_LIMIT_MB = 50  # direct upload limit for the zipped package


def main() -> None:
    if DIST.exists():
        shutil.rmtree(DIST)
    PACKAGE.mkdir(parents=True)

    print("Installing Linux wheels into dist/package ...")
    subprocess.run(
        [
            sys.executable, "-m", "pip", "install",
            "-r", str(BACKEND / "requirements-lambda.txt"),
            "-t", str(PACKAGE),
            "--platform", "manylinux2014_x86_64",
            "--implementation", "cp",
            "--python-version", PYTHON_VERSION,
            "--only-binary=:all:",
            "--upgrade",
        ],
        check=True,
    )

    print("Copying application code ...")
    shutil.copy2(BACKEND / "server.py", PACKAGE / "server.py")
    shutil.copy2(BACKEND / "lambda_handler.py", PACKAGE / "lambda_handler.py")
    shutil.copytree(
        BACKEND / "services",
        PACKAGE / "services",
        ignore=shutil.ignore_patterns("__pycache__", "*.pyc"),
    )

    print("Creating zip ...")
    with zipfile.ZipFile(ZIP_PATH, "w", zipfile.ZIP_DEFLATED) as zf:
        for path in PACKAGE.rglob("*"):
            if path.is_file() and "__pycache__" not in path.parts:
                # Forward slashes are required for paths inside Lambda zips.
                zf.write(path, path.relative_to(PACKAGE).as_posix())

    size_mb = ZIP_PATH.stat().st_size / 1_000_000
    print(f"Built {ZIP_PATH} ({size_mb:.1f} MB)")
    if size_mb > LAMBDA_SIZE_LIMIT_MB:
        print(f"WARNING: larger than {LAMBDA_SIZE_LIMIT_MB} MB. Upload it to S3 instead of direct upload.")


if __name__ == "__main__":
    main()
