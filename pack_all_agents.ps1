$agents = @(
    "AI사이버수사대경수요원에이전트",
    "디자인하는인공지능에이전트용용이",
    "레오유튜브알고리즘전문가",
    "수익화프로젝트",
    "연구자동화에이전트들",
    "위키에이전트"
)

$baseDir = "c:\Users\sam01"
$git = "C:\Program Files\Git\cmd\git.exe"

foreach ($agent in $agents) {
    $dir = Join-Path $baseDir $agent
    if (Test-Path $dir) {
        Write-Host "Processing $agent..."
        
        # Create .gitignore if it doesn't exist
        $gitignorePath = Join-Path $dir ".gitignore"
        if (-not (Test-Path $gitignorePath)) {
            $ignoreContent = @"
.env
__pycache__/
*.pyc
node_modules/
.DS_Store
.venv/
venv/
env/
"@
            Set-Content -Path $gitignorePath -Value $ignoreContent -Encoding UTF8
        } else {
            # Ensure .env is in .gitignore
            $currentIgnore = Get-Content $gitignorePath -Raw
            if ($currentIgnore -notmatch ".env") {
                Add-Content -Path $gitignorePath -Value "`n.env"
            }
        }

        # Initialize git if not already
        if (-not (Test-Path (Join-Path $dir ".git"))) {
            & $git -C $dir init
        }

        # Configure user
        & $git -C $dir config user.email "boss@solopreneur.com"
        & $git -C $dir config user.name "AI Boss"

        # Add and Commit
        & $git -C $dir add .
        $status = & $git -C $dir status --porcelain
        if ($status) {
            & $git -C $dir commit -m "feat: $agent 초기 세팅 및 자동 백업"
            & $git -C $dir branch -M main
            Write-Host "Committed changes for $agent."
        } else {
            & $git -C $dir branch -M main
            Write-Host "No changes to commit for $agent."
        }
    } else {
        Write-Host "Directory $dir not found!"
    }
}
Write-Host "Done!"
