#!/usr/bin/env python3
import os
import re

# Basis-Pfad
base_path = "/Users/niklas.kuhnert/Lorcana_webui/app"

# Seiten die angepasst werden müssen
pages_to_fix = [
    "meta/page.tsx",
    "guides/page.tsx", 
    "probability-calc/page.tsx",
    "deck-import/page.tsx",
    "decks/page.tsx",
    "collection/page.tsx",
    "lore-tracker/page.tsx"
]

# Pattern die ersetzt werden sollen
patterns = [
    (r'<div className="min-h-screen bg-gradient-to-br from-\w+-\d+ via-\w+-\d+ to-\w+-\d+">', '<div className="min-h-screen">'),
    (r'<div className="min-h-screen bg-gradient-to-br from-\w+-\d+ via-\w+-\d+ to-\w+-\d+ flex items-center justify-center">', '<div className="min-h-screen flex items-center justify-center">'),
]

for page in pages_to_fix:
    file_path = os.path.join(base_path, page)
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        for pattern, replacement in patterns:
            content = re.sub(pattern, replacement, content)
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"✅ Fixed: {page}")
        else:
            print(f"ℹ️  No changes needed: {page}")
    else:
        print(f"❌ Not found: {page}")

print("\n🎉 Done!")
