from pathlib import Path

media_folder = Path(
    r"C:\Users\320106685\OneDrive - Philips\Desktop"
    r"\Python_Scripts\Myls_automation\Dinner_Planer\outputr video"
).resolve()

unused_videos = [
    "AQMNwZTFyR8A8ttfGhtFwFqY64M3wm078woSWeyBnwZWBJu7yFUfwAaUIZCIoAcrXIiQoZflO4qN2aLd-mhAIirN_X6hm-JK3HKIbaQ (1).mp4",
    "AQNu35eTgQ-7AOCT1Z3VSgCL34duKRNjFiuWNi_p2h8aj2klqwu50Iu1XMaw5EOaKkM5zSSQ2JUw315WoFukJBOy (1).mp4",
    "AQNxWAOWL63_ZkqseCmaBPMvP5TZzmFlv8sfrHffc-ZQ5Ph2VDAp_08OrYzPvjqaeWzXecWYY3IhCPohOgsYsfb99AKvP-FjMKYCSHA (1).mp4",
    "AQPOT2ndpcKjhj3JDM8gTgEu1ex9PE-rXdLYR0fmp1riYCqdjCwDAd9ltimWxPv2PzOgTLbSGzrj9-fwM1krIKUoMk1ZJ5e06FLiHT4 (1).mp4",
    "snapgram.io_317d5dmq8yzn.mp4",
    "snapgram.io_63za4zh22w5l.mp4",
    "snapgram.io_aoxengbejjbw.mp4",
    "snapgram.io_ejricpl83q1e.mp4",
    "snapgram.io_mnmmecomrldu.mp4",
    "snapgram.io_r0e4w3pidp3h.mp4",
]

if not media_folder.is_dir():
    raise FileNotFoundError(f"Media folder not found: {media_folder}")

targets = [media_folder / name for name in unused_videos]
existing = [path for path in targets if path.is_file()]

print("These unused videos will be removed:")
for path in existing:
    print(f"  {path.name}")

if not existing:
    print("No matching files found; nothing to remove.")
else:
    confirmation = input('\nType DELETE to remove these files: ')
    if confirmation == "DELETE":
        for path in existing:
            # Confirm each file is directly inside the intended media folder.
            if path.resolve().parent != media_folder:
                raise RuntimeError(f"Unexpected file location: {path}")
            path.unlink()
        print(f"Removed {len(existing)} video(s).")
    else:
        print("Cancelled; no files were removed.")