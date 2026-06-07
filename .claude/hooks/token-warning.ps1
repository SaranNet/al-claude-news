# token-warning.ps1 — แจ้งเตือนเมื่อ context ใกล้เต็ม
$input_data = $env:CLAUDE_TOOL_INPUT | ConvertFrom-Json -ErrorAction SilentlyContinue
if (-not $input_data) { exit 0 }

$usage = $env:CLAUDE_CONTEXT_USAGE
if (-not $usage) { exit 0 }

$pct = [int]$usage
if ($pct -ge 85) {
  Write-Output "⛔ CRITICAL TOKEN ALERT: Context ${pct}% full! เริ่ม session ใหม่หรือใช้ /compact"
} elseif ($pct -ge 60) {
  Write-Output "⚠️ TOKEN WARNING: Context ${pct}% full — พิจารณาใช้ /compact"
}
