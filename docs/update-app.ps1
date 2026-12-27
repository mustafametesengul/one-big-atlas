# Writes shared/courses.js, the course data the app shows, from the course files in docs/courses.
# Run it after changing a course file: pwsh docs/update-app.ps1

$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding $false

function Format-Text($text) {
  if ($text.Contains("'")) { '"' + $text.Replace('\', '\\').Replace('"', '\"') + '"' }
  else { "'" + $text.Replace('\', '\\') + "'" }
}

function Get-Match($text, $pattern, $file) {
  $match = [regex]::Match($text, $pattern, 'Multiline')
  if (-not $match.Success) { throw "$($file.Name) has no text for: $pattern" }
  $match.Groups[1].Value
}

$courses = foreach ($file in Get-ChildItem (Join-Path $PSScriptRoot 'courses') -Filter *.md) {
  $text = [IO.File]::ReadAllText($file.FullName, $utf8).Replace("`r`n", "`n")
  $needed = (Get-Match $text '(?s)^## Direct prerequisites\n(.*?)^## ' $file)
  $chapters = [regex]::Matches($text, '(?m)^\d+\. (.+)$') | ForEach-Object { "      $(Format-Text $_.Groups[1].Value)," }
  $prerequisites = [regex]::Matches($needed, '(?m)^- \[(.+?)\]') | ForEach-Object { Format-Text $_.Groups[1].Value }
  $name = Get-Match $text '^# (.+)$' $file
  [pscustomobject]@{
    Name = $name
    Lines = @(
      "  $(Format-Text $name): {"
      "    useful: $(Format-Text (Get-Match $text "^- Why it's useful: (.+)$" $file)),"
      "    history: $(Format-Text (Get-Match $text '^- History: (.+)$' $file)),"
      "    outcome: $(Format-Text (Get-Match $text '^- By the end you can: (.+)$' $file)),"
      "    prerequisites: [$($prerequisites -join ', ')],"
      '    chapters: ['
      $chapters
      '    ],'
      '  },'
    )
  }
}

$lines = @(
  '// Made from docs/courses by docs/update-app.ps1. Change the files there, then run the script.'
  'const courses = {'
  $courses | Sort-Object Name | ForEach-Object { $_.Lines }
  '};'
)
$target = Join-Path (Split-Path $PSScriptRoot) 'shared/courses.js'
[IO.File]::WriteAllText($target, ($lines -join "`r`n") + "`r`n", $utf8)
"Wrote $(@($courses).Count) courses to shared/courses.js"
