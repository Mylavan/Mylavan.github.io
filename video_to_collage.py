from pathlib import Path
import argparse
import shutil
import subprocess

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_SOURCE_FOLDER = BASE_DIR / "outputr video"
DEFAULT_OUTPUT_FOLDER = Path(
    r"\\INGBTCPIC6DT890\Repos\Food_automation_Transporter"
)
FFPROBE = Path(r"C:\ffmpeg\bin\ffprobe.exe")
FFMPEG = Path(r"C:\ffmpeg\bin\ffmpeg.exe")
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp"}
VIDEO_EXTENSIONS = {".mp4", ".mov", ".mkv", ".avi", ".webm", ".m4v"}


def create_collage(video_path: Path, output_file: Path) -> None:
    duration_result = subprocess.run(
        [
            str(FFPROBE),
            "-v", "error",
            "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1",
            str(video_path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    duration = float(duration_result.stdout.strip())
    print(f"Video duration: {duration:.2f} seconds")

    subprocess.run(
        [
            str(FFMPEG),
            "-hide_banner",
            "-loglevel", "error",
            "-i", str(video_path),
            "-vf", "fps=1/2,scale=320:-1,tile=4x4",
            "-frames:v", "1",
            "-q:v", "2",
            "-n", str(output_file),
        ],
        check=True,
    )
    if not output_file.is_file():
        raise RuntimeError(f"No contact sheet was generated for: {video_path}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("source_folder", nargs="?", type=Path, default=DEFAULT_SOURCE_FOLDER)
    parser.add_argument("output_folder", nargs="?", type=Path, default=DEFAULT_OUTPUT_FOLDER)
    args = parser.parse_args()

    source_folder = args.source_folder.resolve()
    output_folder = args.output_folder.resolve()

    if not source_folder.is_dir():
        raise FileNotFoundError(f"Source folder not found: {source_folder}")
    output_folder.mkdir(parents=True, exist_ok=True)
    processed = 0
    skipped = 0

    for source_file in sorted(source_folder.iterdir()):
        if not source_file.is_file():
            continue

        extension = source_file.suffix.lower()
        if extension in IMAGE_EXTENSIONS:
            destination = output_folder / source_file.name
        elif extension in VIDEO_EXTENSIONS:
            destination = output_folder / f"{source_file.stem}.jpg"
        else:
            continue

        if destination.is_file():
            print(f"Skipped existing file: {destination}")
            skipped += 1
            continue
        if destination.exists():
            raise FileExistsError(f"Output path is not a file: {destination}")

        if extension in IMAGE_EXTENSIONS:
            shutil.copy2(source_file, destination)
            print(f"Copied image to: {destination}")
        else:
            if not FFPROBE.is_file():
                raise FileNotFoundError(f"ffprobe not found: {FFPROBE}")
            if not FFMPEG.is_file():
                raise FileNotFoundError(f"ffmpeg not found: {FFMPEG}")
            create_collage(source_file, destination)
            print(f"Contact sheet saved to: {destination}")
        processed += 1

    if processed == 0 and skipped == 0:
        print(f"No supported images or videos found in: {source_folder}")
    else:
        print(f"Processed {processed} file(s); skipped {skipped} existing file(s).")


if __name__ == "__main__":
    main()