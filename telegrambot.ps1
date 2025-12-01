# Path to the file containing the new Telegram bot token
$tokenFile = "telegram.txt"

# Path to the TypeScript file you want to update
$tsFile = "src/app/control/go-data-service.ts"

# Read the new bot token from telegram.txt
$newToken = Get-Content $tokenFile | Select-Object -First 1

# Build the replacement pattern
# Example final URL:
# https://api.telegram.org/botNEW_TOKEN/sendMessage?chat_id=7850776553&text=${result}
$newToken = Get-Content $tokenFile | Select-Object -First 1

# Build the new URL
$newUrl = "https://api.telegram.org/bot$($newToken)/sendMessage?chat_id=7850776553&text=`${result}`"

# Read TS file content
$content = Get-Content $tsFile -Raw

# REGEX pattern (FULLY ESCAPED)
$pattern = 'https://api\.telegram\.org/bot.*?/sendMessage\?chat_id=7850776553&text=\$\{result\}'

# Replace
$updated = $content -replace $pattern, $newUrl

# Save
Set-Content -Path $tsFile -Value $updated