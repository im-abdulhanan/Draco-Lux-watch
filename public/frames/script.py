from pathlib import Path

# Change this to your frames folder
folder = Path(r"D:\Dragon watch project\Frames\third")

files = sorted(folder.glob("frame_*.png"))
total = len(files)

# Pass 1: Rename to temporary names
for i, file in enumerate(files, start=1):
    file.rename(folder / f"temp_{i:06d}.png")

# Pass 2: Rename to reversed names
temps = sorted(folder.glob("temp_*.png"))

for i, file in enumerate(temps, start=1):
    new_number = total - i + 1
    file.rename(folder / f"frame_{new_number:06d}.png")

print("Done!")