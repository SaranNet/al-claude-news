# session-summary.ps1 — สรุป session เมื่อจบ
$logDir = ".claude/logs"
$date = Get-Date -Format "yyyy-MM-dd"
$logFile = "$logDir/tools-$date.log"

if (Test-Path $logFile) {
  $count = (Get-Content $logFile | Measure-Object -Line).Lines
  Write-Output "📊 Session Summary: ใช้ tools ไป $count ครั้งวันนี้ (log: $logFile)"
} else {
  Write-Output "📊 Session ended — no tools logged today"
}
