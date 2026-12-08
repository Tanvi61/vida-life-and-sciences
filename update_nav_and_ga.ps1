## PowerShell script to expand Hospital Stainless Steel Furniture dropdown and inject GA tag
# File: update_nav_and_ga.ps1

# Full submenu HTML (each link on its own line, indented for readability)
$submenu = @'
<div class="submenu">
    <a href="../steam-sterilizer-manufacturer.html">Hospital Sterilizers</a>
    <a href="../sliding-door-steam-sterilizer.html">Automatic Steam Sterilizer (Sliding Door)</a>
    <a href="../manual-door-steam-sterilizer.html">Automatic Steam Sterilizer (Manual Door)</a>
    <a href="../hospital-steam-sterilizer.html">High-Speed Steam Sterilizer</a>
    <a href="../eto-sterilizer-manufacturer.html">ETO Sterilizer</a>
    <a href="../hospital-autoclave-manufacturer.html">Autoclave Class B</a>
    <a href="../cssd-equipment-manufacturer.html">CSSD Equipment</a>
    <a href="../automatic-washer-disinfector.html">Automatic Washer Disinfector</a>
    <a href="../manual-washer-disinfector.html">Manual Washer Disinfector</a>
    <a href="../surgical-instrument-washer.html">Sergical Instrument Washer</a>
    <a href="../ultrasonic-cleaner-for-cssd.html">CSSD Ultrasonic Cleaner</a>
    <a href="../cssd-drying-cabinet.html">CSSD Drying Cabinet</a>
    <a href="../catheter-storage-cabinet.html">Catheter Drying Cabinet</a>
    <a href="../medical-heat-sealer.html">Medical Automatic Heat Sealer</a>
    <a href="../cssd-furniture-manufacturer.html">CSSD Stainless Steel Furniture</a>
    <a href="../double-sink-unit.html">Double Sink Station</a>
    <a href="../single-sink-unit.html">Single Sink Station</a>
    <a href="../cssd-air-water-gun.html">Air &amp; Water Gun</a>
    <a href="../cssd-receiving-table.html">CSSD Receiving Table</a>
    <a href="../cssd-storage-rack.html">CSSD Storage Rack</a>
    <a href="../cssd-equipment-cabinet.html">CSSD Equipment Table</a>
    <a href="../cssd-packing-table.html">Packing Table</a>
    <a href="../cssd-linen-inspection-table.html">CSSD Linen Inspection Table</a>
    <a href="../cssd-pass-box.html">CSSD Pass Box</a>
    <a href="../cssd-transport-trolley.html">Transport Trolley (Hospital Transport Trolley)</a>
    <a href="../cssd-instrument-trolley.html">Instrument Trolley (Hospital Instrument Trolley)</a>
    <a href="../cssd-packing-workstation.html">CSSD Packing Workstation</a>
    <a href="../cssd-perforated-tray.html">CSSD Perforated Tray</a>
    <a href="../cssd-sterilization-box.html">CSSD Sterilization Box</a>
    <a href="../cssd-grid-tray.html">CSSD Grid Tray</a>
    <a href="../automatic-bed-pan-washer.html">Fully Automatic Bedpan Washer Disinfector</a>
    <a href="../manual-bed-pan-washer.html">Manual Bedpan Washer</a>
    <a href="../dirty-utility-sink.html">DU Sink Station (Double Utility Sink Station)</a>
    <a href="../endoscope-storage-cabinet.html">Endoscope Storage Cabinet</a>
    <a href="../stainless-steel-instrument-cabinet.html">SS Instrument Cabinet</a>
    <a href="../elbow-operated-scrub-station.html">Scrub Station (Elbow Operated)</a>
    <a href="../sensor-operated-scrub-station.html">Scrub Station (Sensor Operated)</a>
    <a href="../manual-scrub-station.html">Scrub Station (Manual Operated)</a>
    <a href="../hospital-drug-trolley.html">Drug Trolley (Medicine Trolley)</a>
    <a href="../stainless-steel-swab-holder.html">SS Swab Holder</a>
    <a href="../stainless-steel-apron-stand.html">Lead Apron Stand</a>
    <a href="../hospital-crash-cart.html">SS Crash Cart</a>
    <a href="../stainless-steel-overbed-table.html">SS Overbed Table</a>
    <a href="../hospital-examination-couch.html">Examination Couch</a>
</div>
'@

# Google Analytics snippet (will be inserted right after <head>)
$gaSnippet = @'
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-WG34SP3PS6"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-WG34SP3PS6');
</script>
'@

# Process every HTML file under the project folder recursively
Get-ChildItem -Path "." -Recurse -Filter "*.html" | ForEach-Object {
    $filePath = $_.FullName
    $content = [System.IO.File]::ReadAllText($filePath, [System.Text.Encoding]::UTF8)

    # 1. Replace the Hospital Stainless Steel Furniture submenu with the full list
    $regex = '(?s)(<a href="../hospital-equipment-manufacturer.html"[^>]*>Hospital Stainless Steel Furniture ▸</a>\s*<div class="submenu">).*?(</div>)'
    if ($content -match $regex) {
        # Insert a placeholder first, then replace placeholder with the actual submenu HTML
        $content = $content -replace $regex, "`$1{PLACEHOLDER}`$2"
        $content = $content -replace '{PLACEHOLDER}', $submenu
    }

    # 2. Insert GA snippet after <head> if not already present
    if ($content -notmatch "gtag/js\?id=G-WG34SP3PS6") {
        $headRegex = '(?i)(<head[^>]*>)'
        $content = $content -replace $headRegex, ("`$1`n" + $gaSnippet)
    }

    $utf8NoBom = New-Object System.Text.UTF8Encoding $false
    [System.IO.File]::WriteAllText($filePath, $content, $utf8NoBom)
    Write-Host "Updated $filePath"
}
