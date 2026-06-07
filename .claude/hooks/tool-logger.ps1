# tool-logger.ps1 — บันทึก tool usage
$logDir = ".claude/logs"
if (-not (Test-Path $logDir)) { New-Item -ItemType Directory -Force $logDir | Out-Null }

$date = Get-Date -Format "yyyy-MM-dd"
$time = Get-Date -Format "HH:mm:ss"
$toolName = $env:CLAUDE_TOOL_NAME
$logFile = "$logDir/tools-$date.log"

"[$time] $toolName" | Add-Content -Path $logFile
