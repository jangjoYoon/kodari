import os
import subprocess

agents = [
    "AI사이버수사대경수요원에이전트",
    "디자인하는인공지능에이전트용용이",
    "레오유튜브알고리즘전문가",
    "수익화프로젝트",
    "연구자동화에이전트들",
    "위키에이전트"
]

base_dir = r"c:\Users\sam01"
git_exe = r"C:\Program Files\Git\cmd\git.exe"

for agent in agents:
    agent_dir = os.path.join(base_dir, agent)
    if os.path.exists(agent_dir):
        print(f"Processing {agent}...")
        
        # Write .gitignore
        gitignore_path = os.path.join(agent_dir, ".gitignore")
        ignore_content = ".env\n__pycache__/\n*.pyc\nnode_modules/\n.DS_Store\n.venv/\nvenv/\nenv/\n"
        if not os.path.exists(gitignore_path):
            with open(gitignore_path, "w", encoding="utf-8") as f:
                f.write(ignore_content)
        else:
            with open(gitignore_path, "r", encoding="utf-8") as f:
                content = f.read()
            if ".env" not in content:
                with open(gitignore_path, "a", encoding="utf-8") as f:
                    f.write("\n.env\n")
        
        # Git commands
        subprocess.run([git_exe, "init"], cwd=agent_dir)
        subprocess.run([git_exe, "config", "user.email", "boss@solopreneur.com"], cwd=agent_dir)
        subprocess.run([git_exe, "config", "user.name", "AI Boss"], cwd=agent_dir)
        subprocess.run([git_exe, "add", "."], cwd=agent_dir)
        
        res = subprocess.run([git_exe, "status", "--porcelain"], cwd=agent_dir, capture_output=True, text=True)
        if res.stdout.strip():
            subprocess.run([git_exe, "commit", "-m", "feat: 로컬 백업 자동화 (코다리 부장)"], cwd=agent_dir)
        
        subprocess.run([git_exe, "branch", "-M", "main"], cwd=agent_dir)
        print(f"Done for {agent}.\n")
    else:
        print(f"Skipped {agent} (does not exist).\n")
