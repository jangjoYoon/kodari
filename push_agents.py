import os
import subprocess

agent_remotes = {
    "AI사이버수사대경수요원에이전트": "https://github.com/jangjoYoon/aiciber.git",
    "디자인하는인공지능에이전트용용이": "https://github.com/jangjoYoon/design.git",
    "레오유튜브알고리즘전문가": "https://github.com/jangjoYoon/reo.git",
    "수익화프로젝트": "https://github.com/jangjoYoon/suik.git",
    "연구자동화에이전트들": "https://github.com/jangjoYoon/research.git",
    "위키에이전트": "https://github.com/jangjoYoon/wiki.git"
}

base_dir = r"c:\Users\sam01"
git_exe = r"C:\Program Files\Git\cmd\git.exe"

for agent, remote_url in agent_remotes.items():
    agent_dir = os.path.join(base_dir, agent)
    if os.path.exists(agent_dir):
        print(f"Pushing {agent}...")
        
        res = subprocess.run([git_exe, "remote", "get-url", "origin"], cwd=agent_dir, capture_output=True, text=True)
        if res.returncode == 0:
            subprocess.run([git_exe, "remote", "set-url", "origin", remote_url], cwd=agent_dir)
        else:
            subprocess.run([git_exe, "remote", "add", "origin", remote_url], cwd=agent_dir)
        
        subprocess.run([git_exe, "push", "-u", "origin", "main"], cwd=agent_dir)
        print(f"Done pushing {agent}.\n")
    else:
        print(f"Skipped {agent} (does not exist).\n")
